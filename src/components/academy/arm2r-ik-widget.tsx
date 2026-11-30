"use client";

// Widget "arm2r-ik": phòng thí nghiệm động học ngược tay 2 khớp.
// Triết lý khung multi-agent: widget KHÔNG chứa công thức — mọi tính toán đi
// qua engine thuần TS src/lib/sim/ik2r.ts. Widget chỉ vẽ và hiển thị biến
// trung gian (Explainable Simulation).
//
// Chức năng:
// - Kéo điểm đích (tx, ty) trực tiếp trên SVG (chuột + cảm ứng) hoặc thanh trượt.
// - Engine trả 0 / 1 / 2 nghiệm: 2 nghiệm vẽ đậm + mờ (soi gương qua đường
//   vai -> đích); biên vẽ 1 nghiệm; ngoài vùng với tới báo rõ lý do.
// - Bảng biến trung gian: d, cos(q2) đã thay số, từng bộ góc, sai số kiểm
//   chứng FK khép vòng (verifyIK).

import { useCallback, useMemo, useRef, useState } from "react";
import { Compass, Crosshair, RotateCcw } from "lucide-react";
import { ARM2R_LIMITS, fk2R } from "@/lib/sim/kinematics2r";
import { ik2R, verifyIK } from "@/lib/sim/ik2r";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

const { L_MIN, L_MAX } = ARM2R_LIMITS;
const TWO_PI = 2 * Math.PI;

export interface Arm2RIKParams {
  L1: number;
  L2: number;
  tx: number;
  ty: number;
}

interface Arm2RIKWidgetProps {
  params?: Partial<Arm2RIKParams>;
}

function readParams(raw?: Record<string, number>): Arm2RIKParams {
  const clamp = (v: number | undefined, lo: number, hi: number, dflt: number) =>
    typeof v === "number" && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : dflt;
  return {
    L1: clamp(raw?.L1, L_MIN, L_MAX, 1),
    L2: clamp(raw?.L2, L_MIN, L_MAX, 1),
    tx: clamp(raw?.tx, -2.2, 2.2, 1),
    ty: clamp(raw?.ty, -0.8, 2.6, 1),
  };
}

const fmt = (v: number, digits = 3) =>
  (Math.abs(v) < 5e-4 ? 0 : v).toFixed(digits);

/** Cùng hệ trục với arm2r-fk để hai widget nhìn như cùng một phòng thí nghiệm. */
const VIEW = {
  W: 320,
  H: 320,
  get cx() {
    return this.W / 2;
  },
  get cy() {
    return this.H / 2 + 40;
  },
  scale: 58,
};

function toSvg(x: number, y: number): { sx: number; sy: number } {
  return { sx: VIEW.cx + x * VIEW.scale, sy: VIEW.cy - y * VIEW.scale };
}

/** Giới hạn kéo điểm đích nằm trong vùng nhìn thấy của SVG. */
const TARGET_X_RANGE = [-2.2, 2.2] as const;
const TARGET_Y_RANGE = [-0.8, 2.6] as const;

export function Arm2RIKWidget({ params }: Arm2RIKWidgetProps) {
  const initial = useMemo(() => readParams(params as Record<string, number> | undefined), [params]);
  const [p, setP] = useState<Arm2RIKParams>(initial);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragging = useRef(false);

  // Mọi tính toán đi qua engine — widget không tự viết công thức.
  const ik = useMemo(() => ik2R(p.L1, p.L2, p.tx, p.ty), [p]);

  const targetSvg = toSvg(p.tx, p.ty);
  const originSvg = toSvg(0, 0);

  // Tư thế từng nghiệm — vẽ qua fk2R (không tính tay trong widget).
  const poses = useMemo(
    () =>
      ik.solutions.map((s) => ({
        sol: s,
        fk: fk2R(p.L1, p.L2, s.q1, s.q2),
        fkErr: verifyIK(p.L1, p.L2, s.q1, s.q2, p.tx, p.ty),
      })),
    [ik, p.L1, p.L2, p.tx, p.ty]
  );

  // ---- Kéo điểm đích: đổi toạ độ client -> mét trong thế giới widget ----
  const setTarget = (x: number, y: number) => {
    const cx = Math.min(TARGET_X_RANGE[1], Math.max(TARGET_X_RANGE[0], x));
    const cy = Math.min(TARGET_Y_RANGE[1], Math.max(TARGET_Y_RANGE[0], y));
    setP((prev) => ({ ...prev, tx: cx, ty: cy }));
  };

  const worldFromPointer = useCallback((e: React.PointerEvent<SVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) * VIEW.W) / rect.width;
    const sy = ((e.clientY - rect.top) * VIEW.H) / rect.height;
    return { x: (sx - VIEW.cx) / VIEW.scale, y: (VIEW.cy - sy) / VIEW.scale };
  }, []);

  const onPointerDown = (e: React.PointerEvent<SVGGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    e.preventDefault();
  };
  const onPointerMove = (e: React.PointerEvent<SVGGElement>) => {
    if (!dragging.current) return;
    const w = worldFromPointer(e);
    if (w) setTarget(w.x, w.y);
  };
  const onPointerUp = (e: React.PointerEvent<SVGGElement>) => {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const resetAll = () => setP(initial);
  const setField = (field: keyof Arm2RIKParams, v: number) =>
    setP((prev) => ({ ...prev, [field]: v }));

  const sliderRow = (
    label: string,
    field: keyof Arm2RIKParams,
    min: number,
    max: number,
    step: number,
    value: number,
    valueText: string
  ) => (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="font-mono text-sm text-muted-foreground">{valueText}</span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(vals) => setField(field, vals[0])}
        aria-label={label}
        aria-valuetext={valueText}
      />
    </div>
  );

  const reachMax = p.L1 + p.L2;
  const reachMin = Math.abs(p.L1 - p.L2);
  const reachableColor = ik.reachable ? "var(--primary)" : "var(--destructive)";

  const armLines = (pose: (typeof poses)[number], i: number) => {
    const elbowSvg = toSvg(pose.fk.elbow.x, pose.fk.elbow.y);
    const handSvg = toSvg(pose.fk.hand.x, pose.fk.hand.y);
    const ghost = i === 1;
    return (
      <g key={i} opacity={ghost ? 0.42 : 1}>
        <line
          x1={originSvg.sx}
          y1={originSvg.sy}
          x2={elbowSvg.sx}
          y2={elbowSvg.sy}
          stroke="var(--primary)"
          strokeWidth={ghost ? 5 : 7}
          strokeDasharray={ghost ? "7 5" : undefined}
          strokeLinecap="round"
        />
        <line
          x1={elbowSvg.sx}
          y1={elbowSvg.sy}
          x2={handSvg.sx}
          y2={handSvg.sy}
          stroke="var(--primary)"
          strokeWidth={ghost ? 5 : 7}
          strokeDasharray={ghost ? "7 5" : undefined}
          strokeLinecap="round"
        />
        <circle cx={elbowSvg.sx} cy={elbowSvg.sy} r="5.5" className="fill-background stroke-foreground" strokeWidth="2" />
        <circle cx={handSvg.sx} cy={handSvg.sy} r="6.5" className="fill-primary" opacity={ghost ? 0.7 : 1} />
        <text
          x={elbowSvg.sx + 8}
          y={elbowSvg.sy - 8}
          className="fill-muted-foreground text-[10px]"
        >
          Nghiệm {i + 1}
        </text>
      </g>
    );
  };

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      {/* Vùng hình vẽ */}
      <div className="rounded-xl border bg-card p-3">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW.W} ${VIEW.H}`}
          role="img"
          aria-label={`Bài toán động học ngược: điểm đích (${fmt(p.tx)}, ${fmt(p.ty)}) m cách vai ${fmt(ik.d)} m. ${
            ik.reachable
              ? `${ik.solutions.length} nghiệm: ${ik.solutions
                  .map((s) => `q1=${fmt(s.q1, 2)}, q2=${fmt(s.q2, 2)} rad`)
                  .join(" và ")}.`
              : "Không có nghiệm — điểm ngoài vùng với tới."
          }`}
          className="mx-auto h-auto w-full touch-none select-none"
        >
          {Array.from({ length: 9 }, (_, i) => {
            const gx = VIEW.cx + (i - 4) * VIEW.scale;
            const gy = VIEW.cy + (i - 4) * VIEW.scale;
            return (
              <g key={i} stroke="currentColor" className="text-muted-foreground/15" strokeWidth="0.5">
                {i < 8 && <line x1={gx} y1={0} x2={gx} y2={VIEW.H} />}
                {i < 8 && <line x1={0} y1={gy} x2={VIEW.W} y2={gy} />}
              </g>
            );
          })}

          <g stroke="currentColor" className="text-muted-foreground/40" strokeWidth="1">
            <line x1={VIEW.cx} y1={VIEW.cy - 160} x2={VIEW.cx} y2={VIEW.cy + 60} />
            <line x1={VIEW.cx - 120} y1={VIEW.cy} x2={VIEW.cx + 120} y2={VIEW.cy} />
          </g>

          {/* Vùng với tới: vành ngoài + vành trong */}
          <circle cx={VIEW.cx} cy={VIEW.cy} r={reachMax * VIEW.scale} fill="none" stroke="currentColor" className="text-muted-foreground/60" strokeWidth="1" strokeDasharray="4 4" />
          {reachMin > 0.01 && (
            <circle cx={VIEW.cx} cy={VIEW.cy} r={reachMin * VIEW.scale} fill="none" stroke="currentColor" className="text-muted-foreground/35" strokeWidth="1" strokeDasharray="2 5" />
          )}

          {/* Đường thẳng vai -> đích: trục đối xứng của hai nghiệm */}
          {ik.reachable && ik.solutions.length === 2 && (
            <line
              x1={originSvg.sx}
              y1={originSvg.sy}
              x2={targetSvg.sx}
              y2={targetSvg.sy}
              stroke="currentColor"
              className="text-muted-foreground/70"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
          )}

          {poses.map(armLines)}

          {/* Khớp vai */}
          <circle cx={originSvg.sx} cy={originSvg.sy} r="6" className="fill-background stroke-foreground" strokeWidth="2" />

          {/* Điểm đích: kéo được */}
          <g
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{ cursor: "grab" }}
          >
            <circle cx={targetSvg.sx} cy={targetSvg.sy} r="16" fill="transparent" />
            <circle cx={targetSvg.sx} cy={targetSvg.sy} r="8" fill={reachableColor} fillOpacity="0.25" stroke={reachableColor} strokeWidth="2" />
            <g stroke={reachableColor} strokeWidth="1.5" pointerEvents="none">
              <line x1={targetSvg.sx - 13} y1={targetSvg.sy} x2={targetSvg.sx - 9} y2={targetSvg.sy} />
              <line x1={targetSvg.sx + 9} y1={targetSvg.sy} x2={targetSvg.sx + 13} y2={targetSvg.sy} />
              <line x1={targetSvg.sx} y1={targetSvg.sy - 13} x2={targetSvg.sx} y2={targetSvg.sy - 9} />
              <line x1={targetSvg.sx} y1={targetSvg.sy + 9} x2={targetSvg.sx} y2={targetSvg.sy + 13} />
            </g>
          </g>

          <text x={VIEW.cx + 124} y={VIEW.cy + 12} className="fill-muted-foreground text-[10px]">x (m)</text>
          <text x={VIEW.cx - 26} y={VIEW.cy - 164} className="fill-muted-foreground text-[10px]">y (m)</text>
        </svg>
        <p className="mt-1 text-center text-xs text-muted-foreground">
          {ik.reachable ? (
            <>
              Nghiệm 1: q2 ≥ 0 · Nghiệm 2: q2 ≤ 0 soi gương qua đường vai → đích · Nét đứt: vành vùng với tới ({fmt(reachMin)}–{fmt(reachMax)} m)
            </>
          ) : (
            <>
              Nét đứt: vành vùng với tới ({fmt(reachMin)}–{fmt(reachMax)} m)
            </>
          )}
        </p>
        {!ik.reachable && (
          <p className="mt-1 rounded-lg border border-destructive/40 bg-destructive/10 p-2 text-center text-xs font-medium text-destructive">
            {ik.reason === "too-far"
              ? "Điểm đích xa hơn vành ngoài L1 + L2 — không tồn tại bộ góc nào với tới."
              : "Điểm đích nằm trong lỗ giữa |L1 − L2| — không tồn tại bộ góc nào với tới."}
          </p>
        )}
      </div>

      {/* Bảng điều khiển + biến trung gian */}
      <div className="flex flex-col gap-4">
        <div className="grid gap-3.5 rounded-xl border bg-card p-4">
          {sliderRow("L1 — đoạn vai tới khuỷu", "L1", L_MIN, L_MAX, 0.05, p.L1, `${fmt(p.L1, 2)} m`)}
          {sliderRow("L2 — đoạn khuỷu tới đầu tay", "L2", L_MIN, L_MAX, 0.05, p.L2, `${fmt(p.L2, 2)} m`)}
          {sliderRow("Tx — hoành độ điểm đích", "tx", TARGET_X_RANGE[0], TARGET_X_RANGE[1], 0.05, p.tx, `${fmt(p.tx, 2)} m`)}
          {sliderRow("Ty — tung độ điểm đích", "ty", TARGET_Y_RANGE[0], TARGET_Y_RANGE[1], 0.05, p.ty, `${fmt(p.ty, 2)} m`)}
          <p className="text-xs leading-relaxed text-muted-foreground">
            Mẹo: kéo trực tiếp chấm đích trên hình vẽ cũng được — thanh trượt để chỉnh cho chính xác từng milimet.
          </p>
          <div className="mt-1 flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={resetAll}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              Đặt lại
            </Button>
          </div>
        </div>

        {/* Explainable panel — giải bài ngược từng bước */}
        <div className="rounded-xl border bg-muted/30 p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <Compass className="h-3.5 w-3.5" aria-hidden />
            Bảng biến trung gian — engine ik2R
          </p>
          <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1.5 text-sm">
            <dt className="text-muted-foreground">Điểm đích (x, y)</dt>
            <dd className="font-mono">
              ({fmt(p.tx)}, {fmt(p.ty)}) m
            </dd>
            <dt className="text-muted-foreground">Cách vai: d</dt>
            <dd className="font-mono">{fmt(ik.d)} m</dd>
            {ik.cosQ2 !== null ? (
              <>
                <dt className="text-muted-foreground">cos(q2)</dt>
                <dd className="font-mono">{fmt(ik.cosQ2)}</dd>
              </>
            ) : (
              <>
                <dt className="text-muted-foreground">cos(q2)</dt>
                <dd className="font-mono text-destructive">ngoài [−1, 1] — vô nghiệm</dd>
              </>
            )}
          </dl>
          {ik.reachable && (
            <p className="mt-3 rounded-lg border bg-card p-2.5 font-mono text-xs leading-relaxed text-foreground/85">
              cos(q2) = ({fmt(ik.d * ik.d, 2)} − {fmt(p.L1 * p.L1, 2)} − {fmt(p.L2 * p.L2, 2)}) / (2·{fmt(p.L1, 2)}·{fmt(p.L2, 2)}) = {fmt(ik.cosQ2 ?? 0)}
              <br />
              q2 = ±arccos({fmt(ik.cosQ2 ?? 0)}) = ±{fmt(Math.acos(ik.cosQ2 ?? 0))} rad
            </p>
          )}
          {ik.reachable ? (
            <ul className="mt-3 flex flex-col gap-1.5 text-sm">
              {poses.map((pose, i) => (
                <li key={i} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <span className="font-mono">
                    q1 = {fmt(pose.sol.q1)} rad · q2 = {fmt(pose.sol.q2)} rad
                  </span>
                  <span className="text-xs text-muted-foreground">
                    FK kiểm chứng về ({fmt(pose.fk.hand.x)}, {fmt(pose.fk.hand.y)}) m — sai số {fmt(pose.fkErr)} m
                  </span>
                </li>
              ))}
              {ik.solutions.length === 1 && (
                <li className="text-xs text-muted-foreground">Điểm nằm trên biên vùng với tới: hai nhánh trùng nhau, chỉ còn một tư thế.</li>
              )}
              {ik.solutions.length === 2 && (
                <li className="text-xs text-muted-foreground">Hai nghiệm là ảnh soi gương của nhau qua đường vai → đích.</li>
              )}
            </ul>
          ) : (
            <p className={cn("mt-3 text-xs leading-relaxed text-muted-foreground")}>
              Không có nghiệm để kiểm chứng — hãy kéo điểm đích về trong vành ({fmt(reachMin)}–{fmt(reachMax)} m) rồi thử lại.
            </p>
          )}
        </div>

        {/* Ghi chú kéo */}
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Crosshair className="h-3.5 w-3.5" aria-hidden />
          Kéo chấm đích trên hình để đặt bài toán mới — tay tự tìm lại tư thế tức thì. Góc hiển thị theo quy ước radian, quay ngược chiều kim đồng hồ là dương (một vòng đủ = {fmt(TWO_PI)} rad).
        </p>
      </div>
    </div>
  );
}
