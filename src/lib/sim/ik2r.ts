// Engine động học ngược (inverse kinematics) tay robot 2 khớp phẳng —
// nghiệm giải tích đóng (closed-form) bằng định lí cosine.
//
// Tiếp nối triết lý khung multi-agent: tách mathematical model khỏi
// visualization. Module thuần TypeScript, KHÔNG import React/bất kỳ phụ thuộc
// ngoài engine FK (để kiểm thử độc lập và tái sử dụng giữa các widget).
//
// Quy ước (thừa kế kinematics2r.ts — cùng một đặc tả mathContract):
// - Gốc tọa độ tại khớp vai; trục x sang phải, trục y lên trên.
// - q1: góc đoạn vai -> khuỷu so với trục x; q2: góc khuỷu -> đầu tay
//   so với đoạn thứ nhất; radian, quay ngược chiều kim đồng hồ là dương.
// - Điểm đích (x, y) là tọa độ muốn đầu tay tới đúng.
//
// Lược đồ giải:
//   d²  = x² + y²                        (khoảng cách vai -> đích)
//   c2  = (d² − L1² − L2²) / (2·L1·L2)  (định lí cosine tam giác vai-đích)
//   q2  = ±arccos(c2)                    (hai nhánh: q2 ≥ 0 và q2 ≤ 0)
//   q1  = atan2(y, x) − atan2(L2·sin(q2), L1 + L2·cos(q2))
//
// Số nghiệm theo vị trí đích so với vùng với tới [|L1−L2|, L1+L2]:
// - Ngoài vành: 0 nghiệm (reachable = false, kèm lý do quá xa/quá gần).
// - Trong: đúng 2 nghiệm — hai tư thế soi gương nhau qua đường vai -> đích
//   (cặp elbow đối xứng: góc elbowA = θ − φ và elbowB = θ + φ).
// - Ngay trên biên (duỗi thẳng hết cỡ hoặc gập kín hết cỡ): 1 nghiệm duy
//   nhất, hai nhánh trùng nhau — engine tự gộp sau khi đối chiếu FK.

import { ARM2R_LIMITS, fk2R, normalizeAngle } from "./kinematics2r";

const TOL = ARM2R_LIMITS.TOLERANCE;

export interface IK2RSolution {
  /** Góc khớp vai đã chuẩn hoá về (−π, π]. */
  q1: number;
  /** Góc khớp khuỷu đã chuẩn hoá về (−π, π]. */
  q2: number;
  /** Dấu nhánh q2: 1 = nghiệm q2 ≥ 0, −1 = nghiệm q2 < 0. */
  q2Sign: 1 | -1;
}

export interface IK2RResult {
  /** Điểm đích có bộ góc nào đưa đầu tay tới đúng không. */
  reachable: boolean;
  /** Lý do không với tới (chỉ có nghĩa khi reachable = false). */
  reason?: "too-far" | "too-near";
  /** Khoảng cách vai -> điểm đích (m). */
  d: number;
  /** cos(q2) tính từ định lí cosine; null khi ngoài vùng với tới. */
  cosQ2: number | null;
  /** 0, 1 (biên) hoặc 2 nghiệm; rỗng khi unreachable. */
  solutions: IK2RSolution[];
}

/** Ngưỡng coi hai nghiệm trùng nhau: khác vị trí khớp dưới 1 µm là một tư thế. */
const DEDUP_TOL = 1e-6;

/**
 * Động học ngược tay 2 khớp: cho L1, L2 và điểm đích (x, y) -> các bộ góc
 * (q1, q2) đưa đầu tay tới đúng điểm đích.
 *
 * Từ chối tham số vô lý (L ≤ 0, NaN) giống fk2R để hai engine cùng hành vi.
 */
export function ik2R(L1: number, L2: number, x: number, y: number): IK2RResult {
  if (!Number.isFinite(L1) || !Number.isFinite(L2)) {
    throw new Error("L1 và L2 phải là số hữu hạn.");
  }
  if (L1 <= 0 || L2 <= 0) {
    throw new Error(`Độ dài đoạn phải dương (nhận được L1=${L1}, L2=${L2} m).`);
  }
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    throw new Error("Tọa độ điểm đích (x, y) phải là số hữu hạn.");
  }

  const d = Math.hypot(x, y);
  const outer = L1 + L2;
  const inner = Math.abs(L1 - L2);

  if (d > outer + TOL) {
    return { reachable: false, reason: "too-far", d, cosQ2: null, solutions: [] };
  }
  if (d < inner - TOL) {
    return { reachable: false, reason: "too-near", d, cosQ2: null, solutions: [] };
  }

  // Định lí cosine; kẹp về [−1, 1] chống nhiễu dấu phẩy động tại biên
  // (điểm đúng trên vành -> c2 có thể ra 1 ± vài ulp).
  const c2raw = (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2);
  const c2 = Math.min(1, Math.max(-1, c2raw));
  const gamma = Math.acos(c2);
  const theta = Math.atan2(y, x);

  const build = (q2: number): IK2RSolution => {
    const q1 = theta - Math.atan2(L2 * Math.sin(q2), L1 + L2 * Math.cos(q2));
    return { q1: normalizeAngle(q1), q2: normalizeAngle(q2), q2Sign: q2 >= 0 ? 1 : -1 };
  };

  const solA = build(gamma); // nhánh q2 ≥ 0
  const solB = build(-gamma); // nhánh q2 ≤ 0

  // Gộp nếu hai tư thế trùng nhau về mặt hình học (đúng biên: duỗi thẳng
  // hoặc gập kín). So qua FK — không tin phép so góc trực tiếp.
  const fkA = fk2R(L1, L2, solA.q1, solA.q2);
  const fkB = fk2R(L1, L2, solB.q1, solB.q2);
  const samePose =
    Math.abs(fkA.elbow.x - fkB.elbow.x) < DEDUP_TOL &&
    Math.abs(fkA.elbow.y - fkB.elbow.y) < DEDUP_TOL &&
    Math.abs(fkA.hand.x - fkB.hand.x) < DEDUP_TOL &&
    Math.abs(fkA.hand.y - fkB.hand.y) < DEDUP_TOL;

  return {
    reachable: true,
    d,
    cosQ2: c2,
    solutions: samePose ? [solA] : [solA, solB],
  };
}

/**
 * Kiểm chứng một bộ góc có đưa đầu tay tới đúng điểm đích không (dùng cho
 * explainable panel: rút ra nghiệm xong quay lại FK để đối chiếu).
 */
export function verifyIK(L1: number, L2: number, q1: number, q2: number, x: number, y: number): number {
  const { hand } = fk2R(L1, L2, q1, q2);
  return Math.hypot(hand.x - x, hand.y - y);
}
