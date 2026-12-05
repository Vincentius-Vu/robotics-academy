// Các test case nghiệm thu engine động học thuận 2 khớp (Gate 3 — Simulation validation).
// Nguồn: mathContract.testCases trong agent-ctx/p1-lesson-spec-2r-fk.json,
// trùng khớp Deliverable Contract ROB-KIN-001 của khung multi-agent.
//
// Chạy độc lập bằng: bun run src/lib/sim/test-cases.ts
// (không dùng test framework — đây là bài kiểm chứng số học tự standing-alone,
// in ra PASS/FAIL từng case; mọi case phải PASS với sai số < 1e-9.)

import { ARM2R_LIMITS, fk2R, isReachable, normalizeAngle, reachDistance } from "./kinematics2r";

const TOL = ARM2R_LIMITS.TOLERANCE;
const HALF_PI = 1.5707963267948966;

interface Assert {
  label: string;
  pass: boolean;
  detail: string;
}

function close(a: number, b: number, tol = TOL): boolean {
  return Math.abs(a - b) <= tol;
}

const results: Assert[] = [];

function check(label: string, pass: boolean, detail: string) {
  results.push({ label, pass, detail });
}

// ---- 1. Ba cấu hình chuẩn từ đặc tả (cos(π/2) trong JS = 6.12e-17, đúng lí tưởng trong 1e-9) ----
{
  const { hand } = fk2R(1, 1, 0, 0);
  check(
    "Tay duỗi thẳng ngang: q1=0, q2=0 -> (2, 0)",
    close(hand.x, 2) && close(hand.y, 0),
    `x=${hand.x}, y=${hand.y}`
  );
}
{
  const { hand } = fk2R(1, 1, HALF_PI, 0);
  check(
    "Tay duỗi thẳng đứng: q1=π/2, q2=0 -> (0, 2)",
    close(hand.x, 0) && close(hand.y, 2),
    `x=${hand.x}, y=${hand.y}`
  );
}
{
  const { hand } = fk2R(1, 1, 0, HALF_PI);
  check(
    "Khuỷu gập vuông góc: q1=0, q2=π/2 -> (1, 1)",
    close(hand.x, 1) && close(hand.y, 1),
    `x=${hand.x}, y=${hand.y}`
  );
}

// ---- 2. 100 cấu hình ngẫu nhiên: đối chiếu phép cộng vector trực tiếp (đường kiểm định độc lập) ----
{
  // PRNG có hạt giống cố định -> bộ ngẫu nhiên dựng lại được, deterministic.
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  let maxErr = 0;
  for (let i = 0; i < 100; i++) {
    const L1 = 0.5 + rand() * 1.5;
    const L2 = 0.5 + rand() * 1.5;
    const q1 = (rand() * 2 - 1) * Math.PI;
    const q2 = (rand() * 2 - 1) * Math.PI;
    const { hand } = fk2R(L1, L2, q1, q2);
    // Cộng vector trực tiếp, không dùng fk2R:
    const refX = L1 * Math.cos(q1) + L2 * Math.cos(q1 + q2);
    const refY = L1 * Math.sin(q1) + L2 * Math.sin(q1 + q2);
    maxErr = Math.max(maxErr, Math.abs(hand.x - refX), Math.abs(hand.y - refY));
  }
  check("100 cấu hình ngẫu nhiên vs cộng vector trực tiếp", maxErr < TOL, `maxErr=${maxErr}`);
}

// ---- 3. Chuẩn hoá góc: giá trị ngoài [-π, π] phải quy về đúng khoảng, kết quả không đổi ----
{
  const a = fk2R(1, 1, 0, HALF_PI);
  const b = fk2R(1, 1, 0, HALF_PI + 2 * Math.PI); // q2 ngoài khoảng -> cùng vị trí
  const c = fk2R(1, 1, 0, HALF_PI - 4 * Math.PI); // âm ngoài khoảng -> cùng vị trí
  check(
    "Chuẩn hoá góc ±2π cho cùng vị trí",
    close(a.hand.x, b.hand.x) && close(a.hand.y, b.hand.y) && close(a.hand.x, c.hand.x) && close(a.hand.y, c.hand.y),
    `a=(${a.hand.x},${a.hand.y}) b=(${b.hand.x},${b.hand.y}) c=(${c.hand.x},${c.hand.y})`
  );
  check(
    "normalizeAngle đưa về (-π, π]",
    [0, Math.PI, -Math.PI, 3 * Math.PI, -3 * Math.PI, Math.PI / 2].every((q) => {
      const n = normalizeAngle(q);
      return n > -Math.PI - TOL && n <= Math.PI + TOL;
    }),
    "trong khoảng"
  );
}

// ---- 4. Từ chối tham số vô lý ----
{
  let threw = false;
  try {
    fk2R(0, 1, 0, 0);
  } catch {
    threw = true;
  }
  check("L1 = 0 bị từ chối với lỗi", threw, "throw OK");
  let threwNeg = false;
  try {
    fk2R(1, -0.5, 0, 0);
  } catch {
    threwNeg = true;
  }
  check("L2 âm bị từ chối với lỗi", threwNeg, "throw OK");
  let threwNaN = false;
  try {
    fk2R(1, 1, Number.NaN, 0);
  } catch {
    threwNaN = true;
  }
  check("q1 = NaN bị từ chối", threwNaN, "throw OK");
}

// ---- 5. Vùng với tới: (2.2, 0) ngoài, (1, 1) trong, biên 2.0 đúng bằng trong ----
{
  check("Điểm (2.2, 0) ngoài vùng với tới", !isReachable(1, 1, 2.2, 0), "L1+L2=2 < 2.2");
  check("Điểm (1, 1) nằm trong vùng", isReachable(1, 1, 1, 1), "trong [0, 2]");
  check("Điểm biên (2, 0) chấp nhận được", isReachable(1, 1, 2, 0), "d = L1+L2");
}

// ---- 6. reachDistance: tay duỗi thẳng = L1+L2 (tư thế với xa nhất) ----
{
  const d = reachDistance(1, 1, 0, 0);
  check("reachDistance(duỗi thẳng) = 2", close(d, 2), `d=${d}`);
  const d2 = reachDistance(1, 1, 0, HALF_PI);
  check("reachDistance(gập vuông) = √2", close(d2, Math.SQRT2), `d=${d2}`);
}

// ---- Báo cáo ----
let fails = 0;
for (const r of results) {
  if (!r.pass) fails++;
  console.log(`${r.pass ? "PASS" : "FAIL"} — ${r.label} — ${r.detail}`);
}
console.log("--------------------------------------------------");
console.log(`Tổng: ${results.length} case, ${results.length - fails} PASS, ${fails} FAIL`);
if (fails > 0) {
  process.exitCode = 1;
}
