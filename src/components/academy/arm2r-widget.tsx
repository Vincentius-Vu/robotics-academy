"use client";

// Widget "arm2r-fk": phòng thí nghiệm toán tương tác cho bài học 2R FK.
// Triết lý khung multi-agent: widget KHÔNG chứa công thức — mọi tính toán
// đi qua engine thuần TS src/lib/sim/kinematics2r.ts. Widget chỉ vẽ và
// hiển thị biến trung gian (Explainable Simulation).
//
// Chức năng theo đặc tả P1:
// - 4 thanh trượt: L1, L2 ∈ [0.5, 2.0] m; q1, q2 ∈ [-π, π] rad.
// - SVG: khớp vai tại gốc, đoạn 1 (vai->khuỷu), đoạn 2 (khuỷu->đầu tay),
//   vòng ranh giới vùng với tới (nét đứt), đường quét đầu tay (trace).
// - Bảng biến trung gian: vị trí khuỷu, góc tổng q1+q2, công thức đã thay số.
// - Bấm giữ "Quet q1" để tự quét q1 từ -π tới π giữ q2 (Nhiệm vụ 2).

import { useCallback, useMemo, useRef, useState } from "react";
import { Compass, Play, RotateCcw } from "lucide-react";
import { ARM2R_LIMITS, fk2R, sweepTrace } from "@/lib/sim/kinematics2r";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

const { L_MIN, L_MAX, Q_RANGE } = ARM2R_LIMITS;

export interface Arm2RParams {
  L1: number;
  L2: number;
  q1: number;
  q2: number;
}

interface Arm2RWidgetProps {
  params?: Partial<Arm2RParams>;
}

/** Ép kiểu an toàn tham số khởi tạo từ block data (Record<string, number>). */
function readParams(raw?: Record<string, number>): Arm2RParams {
  const clamp = (v: number | undefined, lo: number, hi: number, dflt: number) =>
    typeof v === "number" && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : dflt;
  return {
    L1: clamp(raw?.L1, L_MIN, L_MAX, 1),
    L2: clamp(raw?.L2, L_MIN, L_MAX, 1),
    q1: clamp(raw?.q1, -Q_RANGE, Q_RANGE, 0.5),
    q2: clamp(raw?.q2, -Q_RANGE, Q_RANGE, 0.8),
  };
}

const fmt = (v: number, digits = 3) =>
  (Math.abs(v) < 5e-4 ? 0 : v).toFixed(digits);

/** Cấu hình khung nhìn SVG: tâm gốc + scale mét -> đơn vị SVG. */
const VIEW = {
  W: 320,
  H: 320,
  get cx() {
    return this.W / 2;
  },
  get cy() {
    return this.H / 2 + 40; // đẩy gốc xuống dưới để có không gian vẽ lên trên
  },
  /** mét -> đơn vị SVG; vừa cho L1=L2=2 (khớp 4 m trải rộng). */
  scale: 58,
};

function toSvg(x: number, y: number): { sx: number; sy: number } {
  return { sx: VIEW.cx + x * VIEW.scale, sy: VIEW.cy - y * VIEW.scale };
}

export function Arm2RWidget({ params }: Arm2RWidgetProps) {
  const initial = useMemo(() => readParams(params as Record<string, number> | undefined), [params]);
  const [p, setP] = useState<Arm2RParams>(initial);

  // Đường quét đầu tay: sinh khi bấm nút, tự huỷ khi đổi L (bán kính đổi).
  const [trace, setTrace] = useState<{ x: number; y: number }[] | null>(null);

  // Tính toán qua engine (widget không tự viết công thức).
  const fk = useMemo(() => fk2R(p.L1, p.L2, p.q1, p.q2), [p]);
  const elbowSvg = toSvg(fk.elbow.x, fk.elbow.y);
  const handSvg = toSvg(fk.hand.x, fk.hand.y);
  const originSvg = toSvg(0, 0);

  // Vòng ranh giới vùng với tới: bán kính ngoài L1+L2 (m).
  const reachMax = p.L1 + p.L2;
  const reachMin = Math.abs(p.L1 - p.L2);

  const sweepingRef = useRef(false);
  const sweepTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearSweep = useCallback(() => {
    sweepingRef.current = false;
    if (sweepTimer.current) {
      clearInterval(sweepTimer.current);
      sweepTimer.current = null;
    }
  }, []);

  /** Nhiệm vụ 2: quét q1 từ -π tới π giữ nguyên q2, vẽ đường đầu tay. */
  const startSweep = useCallback(() => {
    clearSweep();
    sweepingRef.current = true;
    const pts = sweepTrace(p.L1, p.L2, p.q2, -Math.PI, Math.PI, 96);
    let i = 0;
    setTrace([]);
    sweepTimer.current = setInterval(() => {
      i += 4; // mỗi tick advance 4 mẫu -> ~0.8s hết vòng
      if (i >= pts.length) {
        setTrace(pts);
        clearSweep();
        return;
      }
      setTrace(pts.slice(0, i + 1));
    }, 32);
  }, [p.L1, p.L2, p.q2, clearSweep]);

  const resetAll = useCallback(() => {
    clearSweep();
    setTrace(null);
    setP(initial);
  }, [initial, clearSweep]);

  const setField = (field: keyof Arm2RParams, v: number) => {
    clearSweep();
    setTrace(null);
    setP((prev) => ({ ...prev, [field]: v }));
  };

  const sliderRow = (
    label: string,
    field: keyof Arm2RParams,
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

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      {/* Vùng hình vẽ */}
      <div className="rounded-xl border bg-card p-3">
        <svg
          viewBox={`0 0 ${VIEW.W} ${VIEW.H}`}
          role="img"
          aria-label={`Tay robot 2 khớp: khuỷu ở (${fmt(fk.elbow.x)}, ${fmt(fk.elbow.y)}) m, đầu tay ở (${fmt(fk.hand.x)}, ${fmt(fk.hand.y)}) m so với khớp vai. Vùng với tới từ ${fmt(reachMin)} tới ${fmt(reachMax)} m.`}
          className="mx-auto h-auto w-full"
        >
          {/* Lưới ô mờ làm định hướng tọa độ */}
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

          {/* Trục tọa độ đậm hơn */}
          <g stroke="currentColor" className="text-muted-foreground/40" strokeWidth="1">
            <line x1={VIEW.cx} y1={VIEW.cy - 160} x2={VIEW.cx} y2={VIEW.cy + 60} />
            <line x1={VIEW.cx - 120} y1={VIEW.cy} x2={VIEW.cx + 120} y2={VIEW.cy} />
          </g>

          {/* Vùng với tới: vành ngoài (L1+L2) và vành trong |L1-L2| */}
          <circle
            cx={VIEW.cx}
            cy={VIEW.cy}
            r={reachMax * VIEW.scale}
            fill="none"
            stroke="currentColor"
            className="text-muted-foreground/60"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          {reachMin > 0.01 && (
            <circle
              cx={VIEW.cx}
              cy={VIEW.cy}
              r={reachMin * VIEW.scale}
              fill="none"
              stroke="currentColor"
              className="text-muted-foreground/35"
              strokeWidth="1"
              strokeDasharray="2 5"
            />
          )}

          {/* Đường quét đầu tay */}
          {trace && trace.length > 1 && (
            <polyline
              points={trace.map((t) => { const s = toSvg(t.x, t.y); return `${s.sx},${s.sy}`; }).join(" ")}
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.75"
            />
          )}

          {/* Đoạn 1: vai -> khuỷu */}
          <line
            x1={originSvg.sx}
            y1={originSvg.sy}
            x2={elbowSvg.sx}
            y2={elbowSvg.sy}
            stroke="hsl(var(--primary))"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Đoạn 2: khuỷu -> đầu tay */}
          <line
            x1={elbowSvg.sx}
            y1={elbowSvg.sy}
            x2={handSvg.sx}
            y2={handSvg.sy}
            stroke="hsl(var(--primary))"
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.66"
          />

          {/* Khớp vai */}
          <circle cx={originSvg.sx} cy={originSvg.sy} r="6" className="fill-background stroke-foreground" strokeWidth="2" />
          {/* Khớp khuỷu */}
          <circle cx={elbowSvg.sx} cy={elbowSvg.sy} r="5.5" className="fill-background stroke-foreground" strokeWidth="2" />
          {/* Đầu tay */}
          <circle cx={handSvg.sx} cy={handSvg.sy} r="7" className="fill-primary" />
          <circle cx={handSvg.sx} cy={handSvg.sy} r="11" fill="none" stroke="hsl(var(--primary))" strokeWidth="1.5" opacity="0.5" />

          {/* Nhãn trục */}
          <text x={VIEW.cx + 124} y={VIEW.cy + 12} className="fill-muted-foreground text-[10px]">x (m)</text>
          <text x={VIEW.cx - 26} y={VIEW.cy - 164} className="fill-muted-foreground text-[10px]">y (m)</text>
        </svg>
        <p className="mt-1 text-center text-xs text-muted-foreground">
          Nét liền: hai đoạn tay · Nét đứt: vành giới hạn vùng với tới ({fmt(reachMin)}–{fmt(reachMax)} m)
        </p>
      </div>

      {/* Bảng điều khiển + biến trung gian */}
      <div className="flex flex-col gap-4">
        <div className="grid gap-3.5 rounded-xl border bg-card p-4">
          {sliderRow("L1 — đoạn vai tới khuỷu", "L1", L_MIN, L_MAX, 0.05, p.L1, `${fmt(p.L1, 2)} m`)}
          {sliderRow("L2 — đoạn khuỷu tới đầu tay", "L2", L_MIN, L_MAX, 0.05, p.L2, `${fmt(p.L2, 2)} m`)}
          {sliderRow("q1 — góc khớp vai", "q1", -Math.PI, Math.PI, 0.05, p.q1, `${fmt(p.q1, 2)} rad`)}
          {sliderRow("q2 — góc khớp khuỷu", "q2", -Math.PI, Math.PI, 0.05, p.q2, `${fmt(p.q2, 2)} rad`)}
          <div className="mt-1 flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={startSweep}>
              <Play className="h-3.5 w-3.5" aria-hidden />
              Quét q1 (giữ q2)
            </Button>
            <Button variant="outline" size="sm" onClick={resetAll}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              Đặt lại
            </Button>
          </div>
        </div>

        {/* Explainable panel — "robot đang nghĩ gì" */}
        <div className="rounded-xl border bg-muted/30 p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <Compass className="h-3.5 w-3.5" aria-hidden />
            Bảng biến trung gian
          </p>
          <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1.5 text-sm">
            <dt className="text-muted-foreground">Vị trí khuỷu</dt>
            <dd className="font-mono">
              ({fmt(fk.elbow.x)}, {fmt(fk.elbow.y)}) m
            </dd>
            <dt className="text-muted-foreground">Góc đoạn 1 (q1)</dt>
            <dd className="font-mono">{fmt(p.q1, 3)} rad</dd>
            <dt className="text-muted-foreground">Góc tổng (q1 + q2)</dt>
            <dd className="font-mono">{fmt(fk.angle2, 3)} rad</dd>
            <dt className="text-muted-foreground">Đầu tay (x, y)</dt>
            <dd className="font-mono font-semibold">
              ({fmt(fk.hand.x)}, {fmt(fk.hand.y)}) m
            </dd>
          </dl>
          <p className="mt-3 rounded-lg border bg-card p-2.5 font-mono text-xs leading-relaxed text-foreground/85">
            x = {fmt(p.L1, 2)}·cos({fmt(p.q1, 2)}) + {fmt(p.L2, 2)}·cos({fmt(fk.angle2, 2)}) = {fmt(fk.hand.x)}
            <br />
            y = {fmt(p.L1, 2)}·sin({fmt(p.q1, 2)}) + {fmt(p.L2, 2)}·sin({fmt(fk.angle2, 2)}) = {fmt(fk.hand.y)}
          </p>
          <p className={cn("mt-2 text-xs leading-relaxed text-muted-foreground")}>
            Khoảng cách vai tới đầu tay: {fmt(Math.hypot(fk.hand.x, fk.hand.y))} m — luôn nằm trong vùng với tới{" "}
            [{fmt(reachMin)}, {fmt(reachMax)}] m.
          </p>
        </div>
      </div>
    </div>
  );
}
