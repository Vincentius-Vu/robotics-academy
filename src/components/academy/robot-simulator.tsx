"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUp,
  Bot,
  Check,
  Gem,
  Info,
  Play,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Star,
  Target,
  Trash2,
  TriangleAlert,
  Trophy,
  Undo2,
} from "lucide-react";

import type { Dir, SimLevelData } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/* ------------------------------------------------------------------ */
/* Pure simulation helpers                                             */
/* ------------------------------------------------------------------ */

export type SimCommand = "forward" | "left" | "right";

export interface RobotState {
  x: number;
  y: number;
  dir: Dir;
}

export type SimResult = "success" | "crash" | "incomplete";

export interface RobotSimulatorProps {
  levels: SimLevelData[];
  completedLevelIds: string[];
  onLevelComplete: (levelId: string, stars: number) => void;
}

/** Delay between two executed commands, in milliseconds. */
const STEP_INTERVAL_MS = 550;

/** Icon rotation (deg) for each direction: north=0, east=90, south=180, west=270. */
const DIR_DEG: Record<Dir, number> = { north: 0, east: 90, south: 180, west: 270 };

/** Vietnamese compass labels for accessibility strings. */
const DIR_LABEL: Record<Dir, string> = {
  north: "bắc",
  east: "đông",
  south: "nam",
  west: "tây",
};

/** Cell delta for a "forward" command. north decreases y (up), south increases y. */
const DIR_DELTA: Record<Dir, { dx: number; dy: number }> = {
  north: { dx: 0, dy: -1 },
  east: { dx: 1, dy: 0 },
  south: { dx: 0, dy: 1 },
  west: { dx: -1, dy: 0 },
};

const COMMAND_META: Record<SimCommand, { label: string; icon: LucideIcon }> = {
  forward: { label: "Tiến", icon: ArrowUp },
  left: { label: "Quay trái", icon: RotateCcw },
  right: { label: "Quay phải", icon: RotateCw },
};

const COMMAND_ORDER: SimCommand[] = ["forward", "left", "right"];

/** Clockwise ring used for rotation math. */
const CLOCKWISE: Dir[] = ["north", "east", "south", "west"];

function rotate(dir: Dir, turn: "left" | "right"): Dir {
  const index = CLOCKWISE.indexOf(dir);
  const next = turn === "right" ? index + 1 : index + 3;
  return CLOCKWISE[next % 4];
}

function step(state: RobotState, cmd: SimCommand): RobotState {
  if (cmd === "left") return { ...state, dir: rotate(state.dir, "left") };
  if (cmd === "right") return { ...state, dir: rotate(state.dir, "right") };
  const delta = DIR_DELTA[state.dir];
  return { ...state, x: state.x + delta.dx, y: state.y + delta.dy };
}

function cellIsWall(level: SimLevelData, x: number, y: number): boolean {
  return level.walls.some((w) => w.x === x && w.y === y);
}

function isOutOfBounds(level: SimLevelData, x: number, y: number): boolean {
  return x < 0 || y < 0 || x >= level.gridSize || y >= level.gridSize;
}

/** "x-y" keys of the level's valid pickup cells (walls, goal and start excluded defensively). */
function levelPickupKeys(level: SimLevelData): Set<string> {
  const keys = new Set<string>();
  for (const p of level.pickups ?? []) {
    const onGoal = level.goalCell.x === p.x && level.goalCell.y === p.y;
    const onStart = level.start.x === p.x && level.start.y === p.y;
    if (cellIsWall(level, p.x, p.y) || onGoal || onStart) continue;
    keys.add(`${p.x}-${p.y}`);
  }
  return keys;
}

/** True when every required pickup is collected; vacuously true for levels without pickups. */
function allPickupsCollected(required: Set<string>, collected: Set<string>): boolean {
  if (required.size === 0) return true;
  for (const key of required) {
    if (!collected.has(key)) return false;
  }
  return true;
}

/** Stars for a successful run: 3 at or under par, 2 within par + 2, otherwise 1. */
function computeStars(level: SimLevelData, commandCount: number): 1 | 2 | 3 {
  const par = level.parSteps ?? commandCount;
  if (commandCount <= par) return 3;
  if (commandCount <= par + 2) return 2;
  return 1;
}

/** Vietnamese feedback line matching the earned star count. */
function starMessage(stars: 1 | 2 | 3): string {
  if (stars === 3) return "Hoàn hảo! Bạn dùng đúng số lệnh tối ưu.";
  if (stars === 2) return "Rất tốt! Chỉ dùng thêm tối đa 2 lệnh so với tối ưu.";
  return "Hoàn thành! Hãy thử tối ưu số lệnh nhé.";
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function RobotSimulator({
  levels,
  completedLevelIds,
  onLevelComplete,
}: RobotSimulatorProps) {
  const [selectedId, setSelectedId] = useState(levels[0]?.id ?? "");
  const [commands, setCommands] = useState<SimCommand[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [execIndex, setExecIndex] = useState(0);
  const [result, setResult] = useState<SimResult | null>(null);
  const [robot, setRobot] = useState<RobotState>(() =>
    levels[0] ? { ...levels[0].start } : { x: 0, y: 0, dir: "north" }
  );
  const [collected, setCollected] = useState<Set<string>>(() => new Set());

  const robotRef = useRef<RobotState>(robot);
  const collectedRef = useRef<Set<string>>(collected);
  const levelRef = useRef<SimLevelData | undefined>(levels[0]);
  const onCompleteRef = useRef(onLevelComplete);

  const currentLevel = useMemo(
    () => levels.find((lv) => lv.id === selectedId) ?? levels[0],
    [levels, selectedId]
  );

  const completedSet = useMemo(() => new Set(completedLevelIds), [completedLevelIds]);

  const cells = useMemo(() => {
    if (!currentLevel) return [];
    const pickups = levelPickupKeys(currentLevel);
    const list: { x: number; y: number; wall: boolean; goal: boolean; start: boolean; pickup: boolean }[] = [];
    for (let y = 0; y < currentLevel.gridSize; y += 1) {
      for (let x = 0; x < currentLevel.gridSize; x += 1) {
        list.push({
          x,
          y,
          wall: cellIsWall(currentLevel, x, y),
          goal: currentLevel.goalCell.x === x && currentLevel.goalCell.y === y,
          start: currentLevel.start.x === x && currentLevel.start.y === y,
          pickup: pickups.has(`${x}-${y}`),
        });
      }
    }
    return list;
  }, [currentLevel]);

  const pickupKeys = useMemo(
    () => (currentLevel ? levelPickupKeys(currentLevel) : new Set<string>()),
    [currentLevel]
  );

  const remainingPickups = useMemo(() => {
    let count = 0;
    pickupKeys.forEach((key) => {
      if (!collected.has(key)) count += 1;
    });
    return count;
  }, [pickupKeys, collected]);

  // Keep refs in sync so the execution timer never reads stale data.
  useEffect(() => {
    levelRef.current = currentLevel;
  }, [currentLevel]);

  useEffect(() => {
    onCompleteRef.current = onLevelComplete;
  }, [onLevelComplete]);

  /*
   * Execution model: a chained timer driven by an effect keyed on `execIndex`
   * (the "running step" counter). Each executed command advances execIndex,
   * the effect re-runs and schedules the next step 550ms later. The cleanup
   * clears the pending timer on abort ("Đặt lại"), level switch or unmount,
   * so there are no leaks or double-fires.
   */
  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setTimeout(() => {
      const lvl = levelRef.current;
      if (!lvl) {
        setIsRunning(false);
        return;
      }

      const requiredPickups = levelPickupKeys(lvl);
      const cmd = commands[execIndex] as SimCommand | undefined;

      // Queue exhausted: success only when the robot stands on the goal AND
      // every required pickup has been collected, else incomplete.
      if (!cmd) {
        const goal = lvl.goalCell;
        if (
          robotRef.current.x === goal.x &&
          robotRef.current.y === goal.y &&
          allPickupsCollected(requiredPickups, collectedRef.current)
        ) {
          setResult("success");
          onCompleteRef.current(lvl.id, computeStars(lvl, commands.length));
        } else {
          setResult("incomplete");
        }
        setIsRunning(false);
        return;
      }

      const next = step(robotRef.current, cmd);

      // A forward step into a wall or outside the grid stops the run immediately.
      if (
        cmd === "forward" &&
        (isOutOfBounds(lvl, next.x, next.y) || cellIsWall(lvl, next.x, next.y))
      ) {
        setResult("crash");
        setIsRunning(false);
        return;
      }

      robotRef.current = next;
      setRobot(next);

      // A forward step onto a pickup cell collects it; the ref-backed set keeps
      // the timer fresh while the React state re-renders the grid.
      const landedKey = `${next.x}-${next.y}`;
      if (
        cmd === "forward" &&
        requiredPickups.has(landedKey) &&
        !collectedRef.current.has(landedKey)
      ) {
        const nextCollected = new Set(collectedRef.current);
        nextCollected.add(landedKey);
        collectedRef.current = nextCollected;
        setCollected(nextCollected);
      }

      // Reaching the goal mid-queue stops the run with success only when all
      // pickups are collected too; with pickups still pending the queue keeps
      // executing so the robot can collect them.
      const goal = lvl.goalCell;
      if (
        next.x === goal.x &&
        next.y === goal.y &&
        allPickupsCollected(requiredPickups, collectedRef.current)
      ) {
        setResult("success");
        onCompleteRef.current(lvl.id, computeStars(lvl, commands.length));
        setIsRunning(false);
        return;
      }

      setExecIndex(execIndex + 1);
    }, STEP_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [isRunning, execIndex, commands]);

  /* ------------------------- handlers ------------------------- */

  const addCommand = useCallback(
    (cmd: SimCommand) => {
      if (isRunning) return;
      const lvl = levelRef.current;
      if (!lvl) return;
      setCommands((prev) => (prev.length >= lvl.maxCommands ? prev : [...prev, cmd]));
      setResult(null);
    },
    [isRunning]
  );

  const undoLast = useCallback(() => {
    if (isRunning) return;
    setCommands((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
    setResult(null);
  }, [isRunning]);

  const clearAll = useCallback(() => {
    if (isRunning) return;
    setCommands([]);
    setResult(null);
  }, [isRunning]);

  const handleRun = useCallback(() => {
    const lvl = levelRef.current;
    if (!lvl || isRunning || commands.length === 0) return;
    // Every run starts deterministically from the level's start cell.
    const startState: RobotState = { ...lvl.start };
    robotRef.current = startState;
    setRobot(startState);
    // Pickups are collected afresh on every run.
    const nextCollected = new Set<string>();
    collectedRef.current = nextCollected;
    setCollected(nextCollected);
    setResult(null);
    setExecIndex(0);
    setIsRunning(true);
  }, [commands.length, isRunning]);

  const handleReset = useCallback(() => {
    const lvl = levelRef.current;
    if (!lvl) return;
    // Aborts a running program too (effect cleanup clears the pending timer).
    setIsRunning(false);
    setExecIndex(0);
    const startState: RobotState = { ...lvl.start };
    robotRef.current = startState;
    setRobot(startState);
    const nextCollected = new Set<string>();
    collectedRef.current = nextCollected;
    setCollected(nextCollected);
    setResult(null);
  }, []);

  const selectLevel = useCallback((lv: SimLevelData) => {
    setSelectedId(lv.id);
    setIsRunning(false);
    setExecIndex(0);
    setCommands([]);
    setResult(null);
    const startState: RobotState = { ...lv.start };
    robotRef.current = startState;
    setRobot(startState);
    const nextCollected = new Set<string>();
    collectedRef.current = nextCollected;
    setCollected(nextCollected);
  }, []);

  /* ------------------------- early exit ------------------------ */

  if (!currentLevel) {
    return (
      <p className="text-sm text-muted-foreground">Chưa có màn mô phỏng nào.</p>
    );
  }

  const level = currentLevel;
  const cellPct = 100 / level.gridSize;
  const isLevelCompleted = completedSet.has(level.id);
  const paletteDisabled = isRunning || commands.length >= level.maxCommands;
  const queueEmpty = commands.length === 0;
  const runningLabel = `Đang chạy lệnh ${Math.min(execIndex + 1, Math.max(commands.length, 1))}/${commands.length}...`;
  const totalPickups = pickupKeys.size;
  const robotOnGoal = robot.x === level.goalCell.x && robot.y === level.goalCell.y;
  const incompleteMissingPickups =
    result === "incomplete" && robotOnGoal && remainingPickups > 0;
  const gridLabel = `Bảng mô phỏng ${level.gridSize}x${level.gridSize}. Robot ở cột ${robot.x + 1}, hàng ${robot.y + 1}, hướng ${DIR_LABEL[robot.dir]}. Đích ở cột ${level.goalCell.x + 1}, hàng ${level.goalCell.y + 1}.${
    totalPickups > 0
      ? remainingPickups > 0
        ? ` Còn ${remainingPickups} vật phẩm chưa thu thập.`
        : " Đã thu thập đủ vật phẩm."
      : ""
  }`;
  const earnedStars = result === "success" ? computeStars(level, commands.length) : null;

  /* ------------------------- rendering ------------------------- */

  return (
    <section aria-label="Phòng thí nghiệm mô phỏng robot" className="flex flex-col gap-6">
      {/* Level selector */}
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">Chọn màn</h3>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Danh sách màn mô phỏng">
          {levels.map((lv) => {
            const done = completedSet.has(lv.id);
            const selected = lv.id === level.id;
            return (
              <Button
                key={lv.id}
                type="button"
                size="sm"
                variant={selected ? "default" : "outline"}
                onClick={() => selectLevel(lv)}
                aria-label={`Chọn màn ${lv.name}${done ? " (đã hoàn thành)" : ""}`}
                aria-pressed={selected}
                className={cn(
                  !selected &&
                    done &&
                    "border-emerald-500/80 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-700 dark:text-emerald-400 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300"
                )}
              >
                {done && <Check className="size-3.5" aria-hidden="true" />}
                {lv.name}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:items-start">
        {/* Mission card */}
        <Card className="order-1 lg:col-start-2 lg:row-start-1">
          <CardHeader>
            <CardTitle className="text-base">{level.name}</CardTitle>
            <CardDescription>Đọc kỹ mục tiêu và gợi ý trước khi lập trình.</CardDescription>
            <CardAction>
              {isLevelCompleted && (
                <Badge className="border-transparent bg-emerald-600 text-white">
                  <Check aria-hidden="true" />
                  Hoàn thành
                </Badge>
              )}
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-sm leading-relaxed">{level.mission}</p>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Gợi ý: </span>
              {level.hint}
            </p>
            <Badge variant="secondary" className="w-fit">
              Lệnh: {commands.length}/{level.maxCommands}
            </Badge>
          </CardContent>
        </Card>

        {/* Grid */}
        <div className="order-2 flex flex-col gap-3 lg:order-1 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <h3 className="text-sm font-medium">Bảng mô phỏng</h3>
          <div className="mx-auto w-full max-w-md rounded-xl border bg-background p-3 shadow-sm">
            <div
              role="img"
              aria-label={gridLabel}
              className="relative"
            >
              <div
                className="grid"
                style={{ gridTemplateColumns: `repeat(${level.gridSize}, minmax(0, 1fr))` }}
              >
                {cells.map((cell) => (
                  <div key={`${cell.x}-${cell.y}`} className="relative aspect-square">
                    <div
                      className={cn(
                        "absolute inset-[2px] flex items-center justify-center rounded-md",
                        cell.wall
                          ? "bg-stone-300 dark:bg-stone-700"
                          : "border bg-muted/40 dark:bg-muted/20",
                        !cell.wall && cell.goal &&
                          "border-emerald-500/60 bg-emerald-50 dark:border-emerald-700/60 dark:bg-emerald-950/40",
                        !cell.wall && cell.start &&
                          "border-2 border-dashed border-emerald-500/80 bg-emerald-50/70 dark:border-emerald-600/80 dark:bg-emerald-950/20"
                      )}
                    >
                      {!cell.wall && cell.goal && (
                        <Target
                          className="h-[55%] w-[55%] text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                      )}
                      {!cell.wall && cell.pickup && !collected.has(`${cell.x}-${cell.y}`) && (
                        <Gem
                          className="h-[55%] w-[55%] text-amber-500 dark:text-amber-400"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Robot: absolutely positioned so it slides smoothly between cells */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-10 p-[2px] transition-all duration-300 ease-out"
                style={{
                  left: `${robot.x * cellPct}%`,
                  top: `${robot.y * cellPct}%`,
                  width: `${cellPct}%`,
                  height: `${cellPct}%`,
                }}
              >
                <div className="flex h-full w-full items-center justify-center rounded-md bg-emerald-100 shadow-md ring-2 ring-emerald-600/70 dark:bg-emerald-900 dark:ring-emerald-400/70">
                  <Bot
                    className="h-[62%] w-[62%] text-emerald-700 transition-transform duration-300 dark:text-emerald-200"
                    style={{ transform: `rotate(${DIR_DEG[robot.dir]}deg)` }}
                  />
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {totalPickups > 0
                ? "Mũi tên trên robot cho biết hướng robot đang quay. Ô có cờ là đích, ô nền đậm là vật cản, ô có viên ngọc là vật phẩm cần thu thập."
                : "Mũi tên trên robot cho biết hướng robot đang quay. Ô có vòng tròn là đích, ô nền đậm là vật cản."}
            </p>
          </div>
        </div>

        {/* Programming panel */}
        <Card className="order-3 lg:col-start-2 lg:row-start-2">
          <CardHeader>
            <CardTitle className="text-base">Lập trình robot</CardTitle>
            <CardDescription>Xếp chuỗi lệnh theo thứ tự rồi chạy chương trình.</CardDescription>
            <CardAction>
              <Badge variant="secondary">
                Lệnh: {commands.length}/{level.maxCommands}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {/* Command palette */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Thêm lệnh vào chuỗi">
              {COMMAND_ORDER.map((cmd) => {
                const meta = COMMAND_META[cmd];
                return (
                  <Button
                    key={cmd}
                    type="button"
                    variant="outline"
                    onClick={() => addCommand(cmd)}
                    disabled={paletteDisabled}
                    aria-label={`Thêm lệnh ${meta.label}`}
                  >
                    <meta.icon aria-hidden="true" />
                    {meta.label}
                  </Button>
                );
              })}
            </div>

            {/* Command queue */}
            <div
              className="flex max-h-36 flex-wrap gap-1.5 overflow-y-auto"
              style={{ scrollbarWidth: "thin" }}
              aria-label="Chuỗi lệnh đã xếp"
            >
              {queueEmpty ? (
                <p className="text-sm text-muted-foreground">
                  Chưa có lệnh nào. Hãy thêm lệnh từ các nút bên trên.
                </p>
              ) : (
                commands.map((cmd, idx) => {
                  const meta = COMMAND_META[cmd];
                  const isActive = isRunning && idx === execIndex;
                  const isCrashed = result === "crash" && !isRunning && idx === execIndex;
                  return (
                    <Badge
                      key={`${idx}-${cmd}`}
                      variant="outline"
                      className={cn(
                        "px-2 py-1",
                        isActive && "border-transparent bg-emerald-600 text-white",
                        isCrashed && "border-transparent bg-rose-600 text-white"
                      )}
                    >
                      <span className="font-mono text-[10px] opacity-70">{idx + 1}</span>
                      <meta.icon aria-hidden="true" />
                      {meta.label}
                    </Badge>
                  );
                })
              )}
            </div>

            {/* Undo / clear */}
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={undoLast}
                disabled={isRunning || queueEmpty}
                aria-label="Hoàn tác lệnh cuối cùng"
              >
                <Undo2 aria-hidden="true" />
                Hoàn tác
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={clearAll}
                disabled={isRunning || queueEmpty}
                aria-label="Xóa toàn bộ chuỗi lệnh"
              >
                <Trash2 aria-hidden="true" />
                Xóa hết
              </Button>
            </div>

            {/* Run / reset controls */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Điều khiển chương trình">
              <Button
                type="button"
                onClick={handleRun}
                disabled={queueEmpty || isRunning}
                className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700 sm:flex-none dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-500"
                aria-label="Chạy chương trình từ vị trí xuất phát"
              >
                <Play aria-hidden="true" />
                Chạy chương trình
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                aria-label="Đặt lại robot về vị trí xuất phát"
              >
                <RefreshCw aria-hidden="true" />
                Đặt lại
              </Button>
            </div>

            {/* Status / result area */}
            <div aria-live="polite" className="flex flex-col gap-2">
              {isRunning && (
                <p className="animate-pulse text-sm text-muted-foreground">{runningLabel}</p>
              )}

              {!isRunning && result === "success" && (
                <Alert className="border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200 [&>svg]:text-amber-500">
                  <Trophy aria-hidden="true" />
                  <AlertTitle>Thành công!</AlertTitle>
                  <AlertDescription className="flex flex-col gap-2 text-emerald-800/90 dark:text-emerald-300/90">
                    <span>
                      {totalPickups > 0
                        ? `Robot đã tới đích và thu thập đủ ${collected.size}/${totalPickups} vật phẩm.`
                        : "Robot đã tới đích an toàn. Bạn đã giải xong màn này."}
                    </span>
                    {earnedStars !== null && (
                      <div className="flex flex-col gap-1">
                        <div
                          className="flex items-center gap-1"
                          role="img"
                          aria-label={`Xếp hạng ${earnedStars} trên 3 sao`}
                        >
                          {[1, 2, 3].map((slot) => (
                            <Star
                              key={slot}
                              aria-hidden="true"
                              className={cn(
                                "size-4",
                                slot <= earnedStars
                                  ? "fill-current text-amber-500"
                                  : "text-muted-foreground"
                              )}
                            />
                          ))}
                        </div>
                        <p className="text-xs">{starMessage(earnedStars)}</p>
                      </div>
                    )}
                    <span>
                      <Badge className="border-transparent bg-emerald-600 text-white">
                        <Check aria-hidden="true" />
                        Hoàn thành
                      </Badge>
                    </span>
                  </AlertDescription>
                </Alert>
              )}

              {!isRunning && result === "crash" && (
                <Alert variant="destructive">
                  <TriangleAlert aria-hidden="true" />
                  <AlertTitle>Va chạm!</AlertTitle>
                  <AlertDescription>
                    Robot đâm vào vật cản hoặc ra ngoài bảng. Hãy kiểm tra lại chuỗi lệnh.
                  </AlertDescription>
                </Alert>
              )}

              {!isRunning && incompleteMissingPickups && (
                <Alert>
                  <Info aria-hidden="true" />
                  <AlertTitle>Chưa thu thập đủ vật phẩm</AlertTitle>
                  <AlertDescription>
                    Robot đã tới đích nhưng còn {remainingPickups} vật phẩm chưa thu thập. Hãy thêm
                    lệnh đi qua các ô vật phẩm rồi chạy lại.
                  </AlertDescription>
                </Alert>
              )}

              {!isRunning && result === "incomplete" && !incompleteMissingPickups && (
                <Alert>
                  <Info aria-hidden="true" />
                  <AlertTitle>Chưa tới đích</AlertTitle>
                  <AlertDescription>
                    Hết lệnh nhưng robot chưa tới đích. Thêm lệnh hoặc đổi hướng rồi chạy lại.
                  </AlertDescription>
                </Alert>
              )}

              {!isRunning && !result && (
                <p className="text-sm text-muted-foreground">
                  Nhấn &quot;Chạy chương trình&quot; để robot thực hiện chuỗi lệnh từ vị trí xuất phát.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default RobotSimulator;
