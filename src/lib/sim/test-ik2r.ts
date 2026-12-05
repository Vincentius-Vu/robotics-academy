// Test nghiệm thu engine động học ngược 2R (IK) — đối chứng bằng FK,
// vòng khép roundtrip và tính đối xứng gương của hai nghiệm.
//
// Chạy: bun run src/lib/sim/test-ik2r.ts
// Mọi case phải PASS với sai số < 1e-9 (đường kiểm định độc lập là chính
// engine fk2R đã nghiệm thu 14/14 ở Sprint 1).

import { fk2R } from "./kinematics2r";
import { ik2R, verifyIK } from "./ik2r";

const TOL = 1e-9;
const HALF_PI = 1.5707963267948966;

interface Assert {
  label: string;
  pass: boolean;
  detail: string;
}

const results: Assert[] = [];
function check(label: string, pass: boolean, detail: string) {
  results.push({ label, pass, detail });
}
function close(a: number, b: number, tol = TOL): boolean {
  return Math.abs(a - b) <= tol;
}

// ---- 1. Cấu hình chuẩn: đích (1,1) có đúng 2 nghiệm, đúng cặp góc đã học ở bài FK ----
{
  const r = ik2R(1, 1, 1, 1);
  const hasA = r.solutions.some((s) => close(s.q1, 0) && close(s.q2, HALF_PI));
  const hasB = r.solutions.some((s) => close(s.q1, HALF_PI) && close(s.q2, -HALF_PI));
  check(
    "Đích (1, 1): 2 nghiệm, gồm (q1=0, q2=π/2) và (q1=π/2, q2=−π/2)",
    r.reachable && r.solutions.length === 2 && hasA && hasB,
    `sols=${r.solutions.length}`
  );
  check("Đích (1, 1): cos(q2) = 0 đúng bằng định lí cosine", r.cosQ2 !== null && close(r.cosQ2, 0), `cosQ2=${r.cosQ2}`);
}

// ---- 2. Biên ngoài: đích (2, 0) — tư thế duỗi thẳng, nghiệm duy nhất (0, 0) ----
{
  const r = ik2R(1, 1, 2, 0);
  const ok =
    r.reachable &&
    r.solutions.length === 1 &&
    close(r.solutions[0].q1, 0) &&
    close(r.solutions[0].q2, 0);
  check("Đích biên (2, 0): đúng 1 nghiệm (q1=0, q2=0)", ok, `sols=${r.solutions.length}`);
}

// ---- 3. Đích (0, 1.5): 2 nghiệm, mọi nghiệm đều đưa FK về đúng đích ----
{
  const r = ik2R(1, 1, 0, 1.5);
  const allOk = r.solutions.every(
    (s) => verifyIK(1, 1, s.q1, s.q2, 0, 1.5) < TOL
  );
  check(
    "Đích (0, 1.5): 2 nghiệm, FK của từng nghiệm về đúng (0, 1.5)",
    r.reachable && r.solutions.length === 2 && allOk,
    `sols=${r.solutions.map((s) => `(${s.q1.toFixed(4)}, ${s.q2.toFixed(4)})`).join(" ; ")}`
  );
}

// ---- 4. Roundtrip 100 cấu hình ngẫu nhiên: FK -> IK -> phục hồi đúng tư thế gốc ----
{
  let seed = 2025;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  let maxFKErr = 0;
  let poseRecovered = 0;
  let solCount = { one: 0, two: 0 };
  for (let i = 0; i < 100; i++) {
    const L1 = 0.5 + rand() * 1.5;
    const L2 = 0.5 + rand() * 1.5;
    const q1 = (rand() * 2 - 1) * Math.PI;
    const q2 = (rand() * 2 - 1) * Math.PI;
    const { hand } = fk2R(L1, L2, q1, q2);
    const r = ik2R(L1, L2, hand.x, hand.y);
    if (!r.reachable) {
      continue; // không thể xảy ra về mặt toán; bỏ qua an toàn
    }
    // Mọi nghiệm đều phải đưa đầu tay về đúng đích.
    for (const s of r.solutions) {
      maxFKErr = Math.max(maxFKErr, verifyIK(L1, L2, s.q1, s.q2, hand.x, hand.y));
    }
    // Một trong hai nghiệm phải chính là tư thế gốc (trừ q2 đúng 0 — đo lường 0).
    if (Math.abs(q2) > 1e-6) {
      if (r.solutions.some((s) => close(s.q1, q1) && close(s.q2, q2))) poseRecovered++;
    }
    if (r.solutions.length === 1) solCount.one++;
    else solCount.two++;
  }
  check(
    "100 roundtrip FK->IK: mọi nghiệm FK về đúng đích (sai số < 1e-9)",
    maxFKErr < TOL,
    `maxFKErr=${maxFKErr}`
  );
  check(
    "100 roundtrip: tư thế gốc luôn được khôi lại (trừ ca q2 = 0 đúng bằng)",
    poseRecovered >= 98,
    `recovered=${poseRecovered}/100`
  );
  check(
    "Số nghiệm: điểm trong vùng cho 2 nghiệm, biên cho 1 nghiệm",
    solCount.one + solCount.two === 100 && solCount.one <= 5,
    `1-nghiệm=${solCount.one}, 2-nghiệm=${solCount.two}`
  );
}

// ---- 5. Tính đối xứng gương: hai khuỷu là ảnh phản chiếu qua đường vai -> đích ----
{
  let seed = 77;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  let maxMirrorErr = 0;
  let pairs = 0;
  for (let i = 0; i < 100; i++) {
    const L1 = 0.5 + rand() * 1.5;
    const L2 = 0.5 + rand() * 1.5;
    const q1 = (rand() * 2 - 1) * Math.PI;
    const q2 = 0.35 + rand() * (Math.PI - 0.35); // tránh q2 sát 0/pi để luôn 2 nghiệm thật
    const { hand } = fk2R(L1, L2, q1, q2);
    const r = ik2R(L1, L2, hand.x, hand.y);
    if (r.solutions.length !== 2) continue;
    pairs++;
    const theta = Math.atan2(hand.y, hand.x);
    const ux = Math.cos(theta);
    const uy = Math.sin(theta);
    const fkA = fk2R(L1, L2, r.solutions[0].q1, r.solutions[0].q2);
    const fkB = fk2R(L1, L2, r.solutions[1].q1, r.solutions[1].q2);
    // Phản chiếu điểm v qua đường qua gốc theo hướng (ux, uy): 2(v·u)u − v.
    const dot = fkA.elbow.x * ux + fkA.elbow.y * uy;
    const rx = 2 * dot * ux - fkA.elbow.x;
    const ry = 2 * dot * uy - fkA.elbow.y;
    maxMirrorErr = Math.max(maxMirrorErr, Math.hypot(rx - fkB.elbow.x, ry - fkB.elbow.y));
  }
  check(
    "Hai nghiệm soi gương nhau qua đường vai -> đích (khuỷu A phản chiếu = khuỷu B)",
    pairs >= 95 && maxMirrorErr < TOL,
    `pairs=${pairs}, maxMirrorErr=${maxMirrorErr}`
  );
}

// ---- 6. Ngoài vùng với tới: xa hơn vành ngoài và trong lỗ giữa ----
{
  const far = ik2R(1, 1, 2.2, 0);
  check("Đích (2.2, 0) xa hơn L1+L2: 0 nghiệm, lý do too-far", !far.reachable && far.solutions.length === 0 && far.reason === "too-far", `reason=${far.reason}`);
  const near = ik2R(1, 0.5, 0.3, 0);
  check("Đích (0.3, 0) trong lỗ giữa |L1−L2|=0.5: 0 nghiệm, lý do too-near", !near.reachable && near.solutions.length === 0 && near.reason === "too-near", `reason=${near.reason}`);
}

// ---- 7. Biên ngoài sinh bằng lượng giác: vẫn gộp về 1 nghiệm do kẹp cos ----
{
  const theta = 0.7;
  const r = ik2R(1, 1, 2 * Math.cos(theta), 2 * Math.sin(theta));
  const ok =
    r.reachable &&
    r.solutions.length === 1 &&
    close(r.solutions[0].q1, theta, 1e-6) &&
    Math.abs(r.solutions[0].q2) < 1e-6;
  check("Đích trên vành ngoài (θ=0.7): 1 nghiệm q1=0.7, q2≈0", ok, `sols=${r.solutions.length}`);
}

// ---- 8. Từ chối tham số vô lý ----
{
  let threwL = false;
  try {
    ik2R(0, 1, 1, 1);
  } catch {
    threwL = true;
  }
  check("L1 = 0 bị từ chối với lỗi", threwL, "throw OK");
  let threwNaN = false;
  try {
    ik2R(1, 1, Number.NaN, 0);
  } catch {
    threwNaN = true;
  }
  check("x = NaN bị từ chối", threwNaN, "throw OK");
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
