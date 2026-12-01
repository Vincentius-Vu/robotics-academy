"use client";

// Widget "joint-trajectory": phòng thí nghiệm quỹ đạo khớp đa thức bậc 3.
// Triết lý khung multi-agent: widget KHÔNG chứa công thức — mọi tính toán đi
// qua engine thuần TS src/lib/sim/trajectory.ts. Widget chỉ vẽ và hiển thị
// biến trung gian (Explainable Simulation).
//
// Chức năng:
// - 3 thanh trượt: q0, q1 ∈ [−π, π] rad; T ∈ [0.5, 8] s; thanh trượt kim thời gian t.
// - 3 đồ thị recharts: vị trí q(t), vận tốc v(t), gia tốc a(t) + đường kim thời gian.
// - Kim quay SVG: khớp quay từ q0 tới q1 theo q(t) khi bấm Phát.
// - Bảng biến trung gian: hệ số đa thức đã thay số, vmax tại giữa, gia tốc hai đầu.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Gauge, Play, RotateCcw } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import {
  TRAJ_LIMITS,
  accAt,
  cubicTraj,
  posAt,
  sampleTraj,
  velAt,
} from "@/lib/sim/trajectory";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const { Q_RANGE, T_MIN, T_MAX } = TRAJ_LIMITS;
/** Mô phỏng phát lại toàn bộ T trong 3 s đồng hồ — không theo tỉ lệ thật. */
const PLAY_MS = 3000;

export interface TrajParams {
  q0: number;
  q1: number;
  T: number;
}

interface JointTrajectoryWidgetProps {
  params?: Partial<TrajParams>;
}

function readParams(raw?: Record<string, number>): TrajParams {
  const clamp = (v: number | undefined, lo: number, hi: number, dflt: number) =>
    typeof v === "number" && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : dflt;
  return {
    q0: clamp(raw?.q0, -Q_RANGE, Q_RANGE, 0),
    q1: clamp(raw?.q1, -Q_RANGE, Q_RANGE, Math.PI / 2),
    T: clamp(raw?.T, T_MIN, T_MAX, 2),
  };
}

const fmt = (v: number, digits = 3) =>
  (Math.abs(v) < 5e-4 ? 0 : v).toFixed(digits);

/** Kim quay: bản vẽ nhỏ một khớp quay quanh điểm tựa. */
const DIAL = {
  W: 220,
  H: 240,
  cx: 110,
  cy: 168,
  r: 86,
};

function dialPoint(q: number): { sx: number; sy: number } {
  return { sx: DIAL.cx + DIAL.r * Math.cos(q), sy: DIAL.cy - DIAL.r * Math.sin(q) };
}

export function JointTrajectoryWidget({ params }: JointTrajectoryWidgetProps) {
  const initial = useMemo(() => readParams(params as Record<string, number> | undefined), [params]);
  const [p, setP] = useState<TrajParams>(initial);
  const [tPlay, setTPlay] = useState(0);
  const playTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const tr = useMemo(() => cubicTraj(p.q0, p.q1, p.T), [p.q0, p.q1, p.T]);
  const samples = useMemo(() => sampleTraj(tr, 48), [tr]);

  const stopPlay = useCallback(() => {
    if (playTimer.current) {
      clearInterval(playTimer.current);
      playTimer.current = null;
    }
  }, []);

  useEffect(() => stopPlay, [stopPlay]);

  const startPlay = useCallback(() => {
    stopPlay();
    const step = (p.T * 40) / PLAY_MS; // mỗi 40 ms tiến T·40/3000
    setTPlay(0);
    playTimer.current = setInterval(() => {
      setTPlay((prev) => {
        const next = prev + step;
        if (next >= p.T) {
          stopPlay();
          return p.T;
        }
        return next;
      });
    }, 40);
  }, [p.T, stopPlay]);

  const setField = (field: keyof TrajParams, v: number) => {
    stopPlay();
    setTPlay(0);
    setP((prev) => ({ ...prev, [field]: v }));
  };

  const resetAll = () => {
    stopPlay();
    setTPlay(0);
    setP(initial);
  };

  const sliderRow = (
    label: string,
    field: keyof TrajParams,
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

  // Giá trị tức thời tại kim thời gian — mọi số từ engine.
  const qNow = posAt(tr, tPlay);
  const vNow = velAt(tr, tPlay);
  const aNow = accAt(tr, tPlay);

  const dq = p.q1 - p.q0;
  const vMax = (1.5 * dq) / p.T;
  const aEnds = (6 * dq) / (p.T * p.T);

  const hand = dialPoint(qNow);
  const startPt = dialPoint(p.q0);
  const endPt = dialPoint(p.q1);

  const chart = (
    label: string,
    dataKey: "q" | "v" | "a",
    color: string,
    unit: string,
    ariaText: string
  ) => (
    <div className="rounded-xl border bg-card p-3" role="img" aria-label={ariaText}>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label} <span className="normal-case font-normal">({unit})</span>
      </p>
      <div className="h-[120px] w-full text-muted-foreground">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={samples} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.2)" />
            <XAxis
              dataKey="t"
              type="number"
              domain={[0, p.T]}
              tickCount={5}
              tick={{ fill: "currentColor", fontSize: 10 }}
              tickFormatter={(t: number) => t.toFixed(1)}
            />
            <YAxis
              width={38}
              tickCount={3}
              tick={{ fill: "currentColor", fontSize: 10 }}
              tickFormatter={(y: number) => y.toFixed(1)}
            />
            <ReferenceLine x={tPlay} stroke="var(--primary)" strokeWidth={1.5} isFront />
            <Line
              dataKey={dataKey}
              type="monotone"
              stroke={color}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,240px)]">
        {/* Ba đồ thị: vị trí, vận tốc, gia tốc */}
        <div className="flex flex-col gap-3">
          {chart(
            "Vị trí khớp q(t)",
            "q",
            "var(--chart-1)",
            "rad",
            `Đồ thị vị trí q(t): đi từ ${fmt(p.q0, 2)} rad tới ${fmt(p.q1, 2)} rad trong ${fmt(p.T, 2)} giây, đúng nửa đường ở đúng giữa thời gian.`
          )}
          {chart(
            "Vận tốc q̇(t)",
            "v",
            "var(--chart-2)",
            "rad/s",
            `Đồ thị vận tốc: bằng 0 ở hai đầu, đỉnh ${fmt(vMax, 3)} rad/s đúng giữa.`
          )}
          {chart(
            "Gia tốc q̈(t)",
            "a",
            "var(--chart-4)",
            "rad/s²",
            `Đồ thị gia tốc: nhảy từ ${fmt(aEnds, 3)} tới ${fmt(-aEnds, 3)} rad/s², đổi dấu đúng giữa.`
          )}
        </div>

        {/* Kim quay: khớp thật sự quay theo q(t) */}
        <div className="rounded-xl border bg-card p-3">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Kim quay <span className="normal-case font-normal">(khớp đơn)</span>
          </p>
          <svg viewBox={`0 0 ${DIAL.W} ${DIAL.H}`} role="img"
            aria-label={`Kim khớp đang ở ${fmt(qNow, 2)} rad, di chuyển từ ${fmt(p.q0, 2)} tới ${fmt(p.q1, 2)} rad.`}
            className="mx-auto h-auto w-full"
          >
            <circle cx={DIAL.cx} cy={DIAL.cy} r={DIAL.r} fill="none" stroke="currentColor" className="text-muted-foreground/50" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx={DIAL.cx} cy={DIAL.cy} r="6" className="fill-background stroke-foreground" strokeWidth="2" />
            <circle cx={startPt.sx} cy={startPt.sy} r="5" fill="none" stroke="var(--chart-1)" strokeWidth="2" />
            <text x={startPt.sx} y={startPt.sy + 16} textAnchor="middle" className="fill-muted-foreground text-[9px]">q0</text>
            <circle cx={endPt.sx} cy={endPt.sy} r="5" fill="var(--chart-1)" fillOpacity="0.5" stroke="var(--chart-1)" strokeWidth="2" />
            <text x={endPt.sx} y={endPt.sy - 10} textAnchor="middle" className="fill-muted-foreground text-[9px]">q1</text>
            <line x1={DIAL.cx} y1={DIAL.cy} x2={hand.sx} y2={hand.sy} stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" />
            <circle cx={hand.sx} cy={hand.sy} r="7" className="fill-primary" />
          </svg>
          <p className="mt-1 text-center text-xs text-muted-foreground">
            Kim theo q(t) — đậm: vị trí hiện tại · q0: khởi đầu · q1: đích
          </p>
          <dl className="mt-2 grid grid-cols-[auto_1fr] items-baseline gap-x-3 gap-y-1 text-sm">
            <dt className="text-muted-foreground">t</dt>
            <dd className="font-mono">{fmt(tPlay, 2)} / {fmt(p.T, 2)} s</dd>
            <dt className="text-muted-foreground">q(t)</dt>
            <dd className="font-mono font-semibold">{fmt(qNow)} rad</dd>
            <dt className="text-muted-foreground">v(t)</dt>
            <dd className="font-mono">{fmt(vNow)} rad/s</dd>
            <dt className="text-muted-foreground">a(t)</dt>
            <dd className="font-mono">{fmt(aNow)} rad/s²</dd>
          </dl>
        </div>
      </div>

      {/* Điều khiển + biến trung gian */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-3.5 rounded-xl border bg-card p-4">
          {sliderRow("q0 — góc xuất phát", "q0", -Q_RANGE, Q_RANGE, 0.05, p.q0, `${fmt(p.q0, 2)} rad`)}
          {sliderRow("q1 — góc đích", "q1", -Q_RANGE, Q_RANGE, 0.05, p.q1, `${fmt(p.q1, 2)} rad`)}
          {sliderRow("T — thời lượng", "T", T_MIN, T_MAX, 0.1, p.T, `${fmt(p.T, 2)} s`)}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-medium">Kim thời gian t</span>
              <span className="font-mono text-sm text-muted-foreground">{fmt(tPlay, 2)} / {fmt(p.T, 2)} s</span>
            </div>
            <Slider
              min={0}
              max={p.T}
              step={p.T / 100}
              value={[tPlay]}
              onValueChange={(vals) => {
                stopPlay();
                setTPlay(vals[0]);
              }}
              aria-label="Kim thời gian t"
              aria-valuetext={`${fmt(tPlay, 2)} giây trong tổng ${fmt(p.T, 2)} giây`}
            />
          </div>
          <div className="mt-1 flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={startPlay}>
              <Play className="h-3.5 w-3.5" aria-hidden />
              Phát ({PLAY_MS / 1000} s)
            </Button>
            <Button variant="outline" size="sm" onClick={resetAll}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              Đặt lại
            </Button>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Phát mô phỏng rút gọn cả T vào 3 giây đồng hồ để dễ quan sát — trục thời gian trên đồ thị vẫn ghi đúng T thật.
          </p>
        </div>

        {/* Explainable panel — engine cubicTraj */}
        <div className="rounded-xl border bg-muted/30 p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <Gauge className="h-3.5 w-3.5" aria-hidden />
            Bảng biến trung gian — engine cubicTraj
          </p>
          <p className="rounded-lg border bg-card p-2.5 font-mono text-xs leading-relaxed text-foreground/85">
            q(t) = {fmt(p.q0, 2)} + 0·t + {fmt(tr.a2, 4)}·t² − {fmt(Math.abs(tr.a3), 4)}·t³
            <br />
            a2 = 3·Δ/T² = 3·({fmt(dq, 2)})/({fmt(p.T, 2)})² = {fmt(tr.a2, 4)}
            <br />
            a3 = −2·Δ/T³ = −2·({fmt(dq, 2)})/({fmt(p.T, 2)})³ = {fmt(tr.a3, 4)}
          </p>
          <dl className="mt-3 grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1.5 text-sm">
            <dt className="text-muted-foreground">Quãng đường góc Δ</dt>
            <dd className="font-mono">{fmt(dq)} rad</dd>
            <dt className="text-muted-foreground">Vận tốc đỉnh (t = T/2)</dt>
            <dd className="font-mono font-semibold">{fmt(vMax)} rad/s</dd>
            <dt className="text-muted-foreground">Gia tốc hai đầu</dt>
            <dd className="font-mono">±{fmt(Math.abs(aEnds))} rad/s²</dd>
            <dt className="text-muted-foreground">Vận tốc hai đầu</dt>
            <dd className="font-mono">0 — khởi động & phanh êm</dd>
          </dl>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Kéo T gấp đôi: đỉnh vận tốc giảm đúng nửa (tỉ lệ 1/T); kéo Δ lớn hơn: mọi con số phình theo Δ. Đây là cách "sờ" công thức bằng tay.
          </p>
        </div>
      </div>
    </div>
  );
}
