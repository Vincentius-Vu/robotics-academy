"use client";

import { BookOpen, CheckCircle2, FlaskConical, Lock, Medal, FileQuestion, Trophy } from "lucide-react";
import type { ApiContent, ProgressRecord } from "@/lib/types";
import type { GoFn } from "./academy-app";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getModuleStats } from "@/hooks/use-academy";
import { cn } from "@/lib/utils";

interface ProgressViewProps {
  content: ApiContent;
  records: ProgressRecord[];
  go: GoFn;
}

type BadgeKind = "check" | "book" | "quiz" | "medal" | "flask" | "trophy";

const BADGE_DEFS: { id: string; kind: BadgeKind; title: string; desc: string }[] = [
  { id: "first-lesson", kind: "check", title: "Khởi hành", desc: "Hoàn thành bài học đầu tiên" },
  { id: "all-lessons", kind: "book", title: "Nhà thám hiểm robot", desc: "Hoàn thành tất cả bài học" },
  { id: "quiz-3", kind: "quiz", title: "Bộ não robot", desc: "Đậu 3 bài kiểm tra mô-đun" },
  { id: "quiz-all", kind: "medal", title: "Bậc thầy kiểm tra", desc: "Đậu tất cả các bài kiểm tra" },
  { id: "sim-1", kind: "flask", title: "Phi công mô phỏng", desc: "Hoàn thành 1 cấp độ phòng lab" },
  { id: "sim-all", kind: "trophy", title: "Kỹ sư điều khiển", desc: "Hoàn thành tất cả cấp độ phòng lab" },
];

function BadgeGlyph({ kind }: { kind: BadgeKind }) {
  switch (kind) {
    case "check":
      return <CheckCircle2 className="h-5 w-5" aria-hidden />;
    case "book":
      return <BookOpen className="h-5 w-5" aria-hidden />;
    case "quiz":
      return <FileQuestion className="h-5 w-5" aria-hidden />;
    case "medal":
      return <Medal className="h-5 w-5" aria-hidden />;
    case "flask":
      return <FlaskConical className="h-5 w-5" aria-hidden />;
    case "trophy":
      return <Trophy className="h-5 w-5" aria-hidden />;
    default:
      return null;
  }
}

export function ProgressView({ content, records, go }: ProgressViewProps) {
  const lessonTotal = content.modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const quizTotal = content.modules.length;
  const simTotal = content.simLevels.length;
  const grandTotal = lessonTotal + quizTotal + simTotal;

  const lessonsDone = records.filter((r) => r.kind === "lesson" && r.completed).length;
  const quizPassed = records.filter((r) => r.kind === "quiz" && r.completed).length;
  const simDone = records.filter((r) => r.kind === "sim" && r.completed).length;
  const doneTotal = lessonsDone + quizPassed + simDone;
  const overall = grandTotal > 0 ? Math.round((doneTotal / grandTotal) * 100) : 0;

  const quizScores = records.filter((r) => r.kind === "quiz" && r.score !== null);
  const avgScore =
    quizScores.length > 0
      ? Math.round(quizScores.reduce((sum, r) => sum + (r.score ?? 0), 0) / quizScores.length)
      : null;

  const badgeUnlocked: Record<string, boolean> = {
    "first-lesson": lessonsDone >= 1,
    "all-lessons": lessonTotal > 0 && lessonsDone === lessonTotal,
    "quiz-3": quizPassed >= 3,
    "quiz-all": quizTotal > 0 && quizPassed === quizTotal,
    "sim-1": simDone >= 1,
    "sim-all": simTotal > 0 && simDone === simTotal,
  };

  const badges = BADGE_DEFS.map((b) => ({ ...b, unlocked: badgeUnlocked[b.id] ?? false }));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Tiến độ của bạn</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Tiến độ được lưu tự động trên máy chủ mỗi khi bạn hoàn thành bài học, đậu kiểm tra hoặc vượt qua cấp độ lab.
        </p>
      </div>

      {/* Overall */}
      <Card className="py-6">
        <CardHeader>
          <CardTitle className="text-lg">Tổng quan</CardTitle>
          <CardDescription>
            Hoàn thành {doneTotal}/{grandTotal} hạng mục - gồm bài học, bài kiểm tra và cấp độ lab.
            {avgScore !== null && ` Điểm kiểm tra trung bình: ${avgScore}%.`}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Progress value={overall} className="h-3" aria-label={`Tiến độ tổng thể: ${overall}%`} />
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-muted/60 p-3">
              <p className="text-2xl font-bold">
                {lessonsDone}
                <span className="text-sm font-normal text-muted-foreground">/{lessonTotal}</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Bài học</p>
            </div>
            <div className="rounded-xl bg-muted/60 p-3">
              <p className="text-2xl font-bold">
                {quizPassed}
                <span className="text-sm font-normal text-muted-foreground">/{quizTotal}</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Bài kiểm tra đậu</p>
            </div>
            <div className="rounded-xl bg-muted/60 p-3">
              <p className="text-2xl font-bold">
                {simDone}
                <span className="text-sm font-normal text-muted-foreground">/{simTotal}</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Cấp độ lab</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Per module */}
      <Card className="py-6">
        <CardHeader>
          <CardTitle className="text-lg">Chi tiết theo mô-đun</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {content.modules.map((m) => {
            const stats = getModuleStats(records, m.slug, m.lessons.length);
            const percent = stats.lessonTotal > 0 ? Math.round((stats.lessonsDone / stats.lessonTotal) * 100) : 0;
            return (
              <div key={m.slug} className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium">{m.title}</span>
                  <span className="text-muted-foreground">
                    {stats.lessonsDone}/{stats.lessonTotal} bài
                    {stats.quizScore !== null && (stats.quizCompleted ? ` - kiểm tra: ${stats.quizScore}%` : " - kiểm tra: chưa đậu")}
                  </span>
                </div>
                <Progress value={percent} className="h-2" aria-label={`Tiến độ ${m.title}: ${percent}%`} />
              </div>
            );
          })}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-dashed p-3 text-sm">
            <span className="font-medium">Phòng lab mô phỏng</span>
            <span className="flex items-center gap-2 text-muted-foreground">
              {simDone}/{simTotal} cấp độ
              <Button size="sm" variant="outline" onClick={() => go("lab")}>
                Vào lab
              </Button>
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Badges */}
      <section aria-labelledby="badges-heading" className="flex flex-col gap-4">
        <h2 id="badges-heading" className="text-xl font-bold tracking-tight">
          Huân chương
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((b) => (
            <Card
              key={b.id}
              className={cn(
                "py-5 transition-colors",
                b.unlocked ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30" : "opacity-70"
              )}
            >
              <CardContent className="flex items-center gap-3 px-5">
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                    b.unlocked ? "bg-emerald-600 text-white" : "bg-muted text-muted-foreground"
                  )}
                >
                  {b.unlocked ? <BadgeGlyph kind={b.kind} /> : <Lock className="h-4 w-4" aria-hidden />}
                </span>
                <div>
                  <p className="font-semibold">{b.title}</p>
                  <p className="text-xs text-muted-foreground">{b.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
