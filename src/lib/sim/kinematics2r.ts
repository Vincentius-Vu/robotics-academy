// Engine động học thuận (forward kinematics) tay robot 2 khớp phẳng.
// Triết lý từ khung multi-agent: tách mathematical model khỏi visualization.
// Module này KHÔNG import React/bất kỳ phụ thuộc nào — chỉ TypeScript thuần,
// để có thể kiểm thử độc lập và tái sử dụng giữa các widget.
//
// Quy ước (theo đặc tả agent-ctx/p1-lesson-spec-2r-fk.json):
// - Gốc tọa độ tại khớp vai; trục x hướng sang phải, trục y hướng lên trên.
// - q1: góc đoạn thứ nhất (vai -> khuỷu) so với trục x.
// - q2: góc đoạn thứ hai (khuỷu -> đầu tay) so với đoạn thứ nhất.
// - Góc tính bằng radian; quay ngược chiều kim đồng hồ là dương.
// - Độ dài L1, L2 tính bằng mét, phải dương.
// - Sai số chấp nhận khi so sánh với nghiệm giải tích: 1e-9.

export interface Joint2D {
  x: number;
  y: number;
}

export interface FK2RResult {
  /** Vị trí khớp khuỷu (cuối đoạn thứ nhất). */
  elbow: Joint2D;
  /** Vị trí đầu tay (cuối đoạn thứ hai). */
  hand: Joint2D;
  /** Góc tuyệt đối của đoạn thứ hai so với trục x (= q1 + q2). */
  angle2: number;
}

/** Giới hạn tham số widget: L ∈ [0.5, 2.0] m, q ∈ [-π, π] rad. */
export const ARM2R_LIMITS = {
  L_MIN: 0.5,
  L_MAX: 2.0,
  Q_RANGE: Math.PI,
  /** Sai số chấp nhận khi đối chiếu giải tích. */
  TOLERANCE: 1e-9,
} as const;

/** Chuẩn hoá góc về khoảng (-π, π] bằng phép lấy phần dư — theo đặc tả §mathContract.limits. */
export function normalizeAngle(q: number): number {
  // Tất cả thao tác trên số thực; dùng 2π để giữ dấu đúng cho cả q âm.
  const TWO_PI = 2 * Math.PI;
  let r = q % TWO_PI;
  if (r > Math.PI) r -= TWO_PI;
  if (r <= -Math.PI) r += TWO_PI;
  return r;
}

/**
 * Động học thuận tay 2 khớp: cho L1, L2, q1, q2 -> vị trí khuỷu và đầu tay.
 *
 * x = L1·cos(q1) + L2·cos(q1+q2)
 * y = L1·sin(q1) + L2·sin(q1+q2)
 *
 * Với q ngoài [-π, π]: tự động chuẩn hoá bằng normalizeAngle trước khi tính.
 * Với L1/L2 <= 0: ném lỗi với thông báo rõ ràng (giá trị vô lý về vật lý).
 */
export function fk2R(L1: number, L2: number, q1: number, q2: number): FK2RResult {
  if (!Number.isFinite(L1) || !Number.isFinite(L2)) {
    throw new Error("L1 và L2 phải là số hữu hạn.");
  }
  if (L1 <= 0 || L2 <= 0) {
    throw new Error(`Độ dài đoạn phải dương (nhận được L1=${L1}, L2=${L2} m).`);
  }
  if (!Number.isFinite(q1) || !Number.isFinite(q2)) {
    throw new Error("Góc q1, q2 phải là số hữu hạn (radian).");
  }

  const a1 = normalizeAngle(q1);
  const a2 = normalizeAngle(q2);
  const angleTotal = a1 + a2;

  const elbow: Joint2D = { x: L1 * Math.cos(a1), y: L1 * Math.sin(a1) };
  const hand: Joint2D = {
    x: elbow.x + L2 * Math.cos(angleTotal),
    y: elbow.y + L2 * Math.sin(angleTotal),
  };

  return { elbow, hand, angle2: angleTotal };
}

/**
 * Khoảng cách từ vai tới đầu tay (độ dài vector vị trí đầu tay).
 * Dùng cho bài tập "điểm ngoài vùng với tới": điểm (2.2, 0) cách vai 2.2 m
 * > L1 + L2 = 2 m nên không thể chạm tới.
 */
export function reachDistance(L1: number, L2: number, q1: number, q2: number): number {
  const { hand } = fk2R(L1, L2, q1, q2);
  return Math.hypot(hand.x, hand.y);
}

/**
 * Kiểm tra một điểm có nằm trong vùng với tới của tay hay không (điều kiện
 * cần, không đủ — chưa xét va chạm): |L1 - L2| <= d <= L1 + L2.
 * Dùng cho widget vẽ vòng ranh giới workspace.
 */
export function isReachable(L1: number, L2: number, px: number, py: number): boolean {
  const d = Math.hypot(px, py);
  const min = Math.abs(L1 - L2);
  const max = L1 + L2;
  // Thêm epsilon để biên đúng bằng không bị đẩy ra ngoài do sai số số thực.
  const eps = ARM2R_LIMITS.TOLERANCE;
  return d >= min - eps && d <= max + eps;
}

/**
 * Sinh đường quét (trace) của đầu tay khi q1 quét từ qStart tới qEnd (giữ q2).
 * Trả về mảng điểm {x, y} phục vụ vẽ quỹ đạo cung tròn trong widget.
 */
export function sweepTrace(
  L1: number,
  L2: number,
  q2: number,
  qStart: number,
  qEnd: number,
  samples = 64
): Joint2D[] {
  const pts: Joint2D[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const q1 = qStart + (qEnd - qStart) * t;
    const { hand } = fk2R(L1, L2, q1, q2);
    pts.push({ x: hand.x, y: hand.y });
  }
  return pts;
}
