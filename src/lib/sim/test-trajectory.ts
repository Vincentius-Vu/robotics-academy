// Test nghiệm thu engine quỹ đạo khớp đa thức bậc 3 — đối chứng bằng
// dạng đóng (smoothstep) và đạo hàm giải tích, đường kiểm định độc lập.
//
// Chạy: bun run src/lib/sim/test-trajectory.ts
// Mọi case phải PASS với sai số < 1e-9.

import { TRAJ_LIMITS, accAt, cubicTraj, posAt, sampleTraj, velAt } from "./trajectory";

const TOL = TRAJ_LIMITS.TOLERANCE;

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

// ---- 1. Ví dụ chuẩn q0=0, q1=1, T=2: hệ số và điều kiện biên ----
{
  const tr = cubicTraj(0, 1, 2);
  const okCoef = close(tr.a0, 0) && close(tr.a1, 0) && close(tr.a2, 0.75) && close(tr.a3, -0.25);
  check("Hệ số (0, 1, 2): a2 = 3Δ/T² = 0.75, a3 = −2Δ/T³ = −0.25", okCoef, `a2=${tr.a2}, a3=${tr.a3}`);
  const okBoundary =
    close(posAt(tr, 0), 0) &&
    close(posAt(tr, 2), 1) &&
    close(velAt(tr, 0), 0) &&
    close(velAt(tr, 2), 0);
  check("Điều kiện biên: q(0)=0, q(T)=1, v(0)=v(T)=0", okBoundary, `v0=${velAt(tr, 0)}, vT=${velAt(tr, 2)}`);
}

// ---- 2. Ví dụ chuẩn: giá trị giữa đúng số dễ kiểm tay ----
{
  const tr = cubicTraj(0, 1, 2);
  const ok =
    close(posAt(tr, 0.5), 0.15625) &&
    close(posAt(tr, 1), 0.5) &&
    close(posAt(tr, 1.5), 0.84375) &&
    close(velAt(tr, 0.5), 0.5625) &&
    close(velAt(tr, 1), 0.75) &&
    close(accAt(tr, 0), 1.5) &&
    close(accAt(tr, 1), 0) &&
    close(accAt(tr, 2), -1.5);
  check(
    "Giá trị t=0.5/1/1.5: q = 0.15625 / 0.5 / 0.84375; v = 0.5625 / 0.75; a = 1.5 / 0 / −1.5",
    ok,
    "so với tính tay bằng dạng đóng"
  );
}

// ---- 3. 100 cấu hình ngẫu nhiên: đa thức hệ số vs dạng đóng smoothstep ----
{
  let seed = 11;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  let maxPosErr = 0;
  let maxVelErr = 0;
  let maxAccErr = 0;
  for (let i = 0; i < 100; i++) {
    const q0 = (rand() * 2 - 1) * Math.PI;
    const q1 = (rand() * 2 - 1) * Math.PI;
    const T = 0.5 + rand() * 7.5;
    const tr = cubicTraj(q0, q1, T);
    const dq = q1 - q0;
    for (let k = 0; k <= 20; k++) {
      const t = (T * k) / 20;
      // Đường kiểm định độc lập: dạng đóng smoothstep và đạo hàm giải tích.
      const refQ = q0 + dq * (3 * t * t / (T * T) - 2 * t * t * t / (T * T * T));
      const refV = dq * (6 * t / (T * T) - 6 * t * t / (T * T * T));
      const refA = dq * (6 / (T * T) - 12 * t / (T * T * T));
      maxPosErr = Math.max(maxPosErr, Math.abs(posAt(tr, t) - refQ));
      maxVelErr = Math.max(maxVelErr, Math.abs(velAt(tr, t) - refV));
      maxAccErr = Math.max(maxAccErr, Math.abs(accAt(tr, t) - refA));
    }
  }
  check(
    "100 cấu hình x 21 mẫu: đa thức = dạng đóng (q, v, a) sai số < 1e-9",
    maxPosErr < TOL && maxVelErr < TOL && maxAccErr < TOL,
    `maxErr q/v/a = ${maxPosErr} / ${maxVelErr} / ${maxAccErr}`
  );
}

// ---- 4. Đỉnh vận tốc tại đúng giữa: vmax = 1.5·Δ/T; gia tốc hai đầu ±6Δ/T² ----
{
  const tr = cubicTraj(0.3, -1.2, 4);
  const pts = sampleTraj(tr, 200);
  let vmax = 0;
  let tArg = 0;
  for (const p of pts) {
    if (Math.abs(p.v) > Math.abs(vmax)) {
      vmax = p.v;
      tArg = p.t;
    }
  }
  const expectVmax = 1.5 * (-1.2 - 0.3) / 4;
  check(
    "vmax = 1.5·Δ/T đúng tại t = T/2 (Δ âm: đỉnh là đáy âm)",
    Math.abs(tArg - 2) < 4 / 200 + 1e-12 && close(vmax, expectVmax, 1e-9),
    `argmax t=${tArg}, vmax=${vmax}, expect=${expectVmax}`
  );
  check(
    "Gia tốc biên: a(0) = 6Δ/T², a(T) = −6Δ/T², a(T/2) = 0",
    close(accAt(tr, 0), 6 * (-1.5) / 16) && close(accAt(tr, 4), -6 * (-1.5) / 16) && close(accAt(tr, 2), 0),
    `a0=${accAt(tr, 0)}, aT=${accAt(tr, 4)}`
  );
}

// ---- 5. Đối xứng: q(t)+q(T−t) = q0+q1; v(t) = v(T−t); a(t) = −a(T−t) ----
{
  const tr = cubicTraj(-0.8, 1.1, 3);
  let maxSymErr = 0;
  let maxVErr = 0;
  let maxAErr = 0;
  for (let k = 0; k <= 50; k++) {
    const t = (3 * k) / 50;
    maxSymErr = Math.max(maxSymErr, Math.abs(posAt(tr, t) + posAt(tr, 3 - t) - (tr.q0 + tr.q1)));
    maxVErr = Math.max(maxVErr, Math.abs(velAt(tr, t) - velAt(tr, 3 - t)));
    maxAErr = Math.max(maxAErr, Math.abs(accAt(tr, t) + accAt(tr, 3 - t)));
  }
  check(
    "Đối xứng quanh T/2: q phản chiếu, v chẵn, a lẻ",
    maxSymErr < TOL && maxVErr < TOL && maxAErr < TOL,
    `err q/v/a = ${maxSymErr} / ${maxVErr} / ${maxAErr}`
  );
}

// ---- 6. Không vượt quá đích rồi quay lại (đơn điệu) ----
{
  const tr = cubicTraj(0, Math.PI / 2, 2);
  const pts = sampleTraj(tr, 100);
  const monotonic = pts.every((p) => p.q >= -TOL && p.q <= Math.PI / 2 + TOL);
  const velPos = pts.every((p) => p.v >= -1e-12);
  check("Đơn điệu: q luôn trong [q0, q1], vận tốc luôn ≥ 0 khi Δ > 0", monotonic && velPos, "không vượt đích");
}

// ---- 7. Từ chối tham số vô lý + kẹp t ngoài [0, T] ----
{
  let threwT0 = false;
  try {
    cubicTraj(0, 1, 0);
  } catch {
    threwT0 = true;
  }
  check("T = 0 bị từ chối với lỗi", threwT0, "throw OK");
  let threwNeg = false;
  try {
    cubicTraj(0, 1, -2);
  } catch {
    threwNeg = true;
  }
  check("T âm bị từ chối với lỗi", threwNeg, "throw OK");
  let threwNaN = false;
  try {
    cubicTraj(Number.NaN, 1, 2);
  } catch {
    threwNaN = true;
  }
  check("q0 = NaN bị từ chối", threwNaN, "throw OK");
  const tr = cubicTraj(0.2, 0.9, 2);
  const clampOk = close(posAt(tr, -5), 0.2) && close(posAt(tr, 99), 0.9);
  check("t ngoài [0, T] bị kẹp: q về đúng q0 / q1", clampOk, "clamp OK");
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
