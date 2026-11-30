// Engine quỹ đạo khớp (joint trajectory) dạng đa thức bậc 3 — công thức
// mượt cho một khớp quay từ góc q0 tới góc q1 trong thời gian T giây.
//
// Tiếp nối triết lý khung multi-agent: model toán tách khỏi visualization,
// module thuần TypeScript, KHÔNG import React — kiểm thử độc lập được.
//
// Bài toán: chọn đa thức
//     q(t) = a0 + a1·t + a2·t² + a3·t³
// thỏa 4 điều kiện biên:
//     q(0) = q0        (khởi đầu đúng góc cũ)
//     q(T) = q1        (kết thúc đúng góc mới)
//     q̇(0) = 0         (khởi động êm — vận tốc bằng 0)
//     q̇(T) = 0         (dừng êm — vận tốc bằng 0)
// Nghiệm duy nhất:
//     a0 = q0;  a1 = 0;  a2 = 3·(q1−q0)/T²;  a3 = −2·(q1−q0)/T³
// Dạng gọn tương đương (smoothstep):
//     q(t) = q0 + (q1−q0)·(3t²/T² − 2t³/T³)
//
// Các tính chất dùng trong bài học (đều được test đối chứng):
// - q(T/2) = (q0+q1)/2 — đi đúng nửa đường đúng nửa thời gian (đối xứng).
// - q̇(t) = (q1−q0)·(6t/T² − 6t²/T³); cực đại tại t = T/2:
//   q̇max = 1.5·(q1−q0)/T.
// - q̈(t) = (q1−q0)·(6/T² − 12t/T³); q̈(0) = 6Δ/T², q̈(T) = −6Δ/T²,
//   q̈(T/2) = 0 — đổi dấu giữa hai nửa: tăng tốc rồi phanh.
// - q(t) đơn điệu (không vượt quá q1 rồi quay lại) khi Δq ≠ 0.

export interface CubicTraj {
  q0: number;
  q1: number;
  T: number;
  /** Hệ số đa thức q(t) = a0 + a1·t + a2·t² + a3·t³. */
  a0: number;
  a1: number;
  a2: number;
  a3: number;
}

export interface TrajSample {
  t: number;
  q: number;
  v: number;
  a: number;
}

/** Giới hạn tham số widget: q ∈ [−π, π] rad, T ∈ [0.5, 8] s. */
export const TRAJ_LIMITS = {
  Q_RANGE: Math.PI,
  T_MIN: 0.5,
  T_MAX: 8,
  /** Sai số chấp nhận khi đối chiếu giải tích. */
  TOLERANCE: 1e-9,
} as const;

/**
 * Dựng quỹ đạo đa thức bậc 3 từ (q0, q1, T). Từ chối T ≤ 0 hoặc NaN —
 * thời lượng phải là số dương hữu hạn, góc phải hữu hạn.
 */
export function cubicTraj(q0: number, q1: number, T: number): CubicTraj {
  if (!Number.isFinite(q0) || !Number.isFinite(q1)) {
    throw new Error("Góc q0, q1 phải là số hữu hạn (radian).");
  }
  if (!Number.isFinite(T) || T <= 0) {
    throw new Error(`Thời lượng T phải dương (nhận được T=${T} s).`);
  }
  const dq = q1 - q0;
  return {
    q0,
    q1,
    T,
    a0: q0,
    a1: 0,
    a2: (3 * dq) / (T * T),
    a3: (-2 * dq) / (T * T * T),
  };
}

/** Vị trí q(t) — t tự kẹp về [0, T] để calling side không lo tràn. */
export function posAt(tr: CubicTraj, t: number): number {
  const tc = Math.min(tr.T, Math.max(0, t));
  return tr.a0 + tr.a1 * tc + tr.a2 * tc * tc + tr.a3 * tc * tc * tc;
}

/** Vận tốc q̇(t) = a1 + 2a2·t + 3a3·t² — t kẹp về [0, T]. */
export function velAt(tr: CubicTraj, t: number): number {
  const tc = Math.min(tr.T, Math.max(0, t));
  return tr.a1 + 2 * tr.a2 * tc + 3 * tr.a3 * tc * tc;
}

/** Gia tốc q̈(t) = 2a2 + 6a3·t — t kẹp về [0, T]. */
export function accAt(tr: CubicTraj, t: number): number {
  const tc = Math.min(tr.T, Math.max(0, t));
  return 2 * tr.a2 + 6 * tr.a3 * tc;
}

/** Lấy mẫu đều n+1 điểm từ t=0 tới t=T phục vụ vẽ đồ thị. */
export function sampleTraj(tr: CubicTraj, samples = 48): TrajSample[] {
  const pts: TrajSample[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = (tr.T * i) / samples;
    pts.push({ t, q: posAt(tr, t), v: velAt(tr, t), a: accAt(tr, t) });
  }
  return pts;
}
