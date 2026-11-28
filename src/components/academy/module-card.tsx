"use client";

import { CheckCircle2, Clock, FileQuestion } from "lucide-react";
import type { ApiModule } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getModuleColor, getModuleStats, type ModuleStats } from "@/hooks/use-academy";
import { ModuleIcon } from "./module-icon";
import { cn } from "@/lib/utils";

interface ModuleCardProps {
  module: ApiModule;
  stats: ModuleStats;
  onStart: () => void;
}

export function ModuleCard({ module: m, stats, onStart }: ModuleCardProps) {
  const color = getModuleColor(m.color);
  const percent = stats.lessonTotal > 0 ? Math.round((stats.lessonsDone / stats.lessonTotal) * 100) : 0;
  const done = stats.lessonsDone === stats.lessonTotal && stats.quizCompleted;

  return (
    <Card
      role="button"
      tabIndex={0}
      aria-label={`Mở mô-đun ${m.title}`}
      onClick={onStart}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onStart();
        }
      }}
      className={cn(
        "cursor-pointer gap-4 py-6 transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring",
        done && "border-emerald-300 dark:border-emerald-800"
      )}
    >
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl", color.iconBg)}>
            <ModuleIcon icon={m.icon} className={cn("h-6 w-6", color.iconFg)} />
          </span>
          {done ? (
            <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
              Hoàn thành
            </span>
          ) : (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {m.lessons.reduce((sum, l) => sum + l.minutes, 0)} phút
            </span>
          )}
        </div>

        <div>
          <h3 className="font-semibold leading-snug">{m.title}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{m.description}</p>
        </div>

        <div className="mt-auto flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {stats.lessonsDone}/{stats.lessonTotal} bài học
              {stats.quizScore !== null ? ` - kiểm tra ${stats.quizScore}%` : " - chưa kiểm tra"}
            </span>
            <span className="flex items-center gap-1">
              <FileQuestion className="h-3.5 w-3.5" aria-hidden />
              {m.questions.length} câu
            </span>
          </div>
          <Progress value={percent} aria-label={`Tiến độ mô-đun ${m.title}: ${percent}%`} className="h-2" />
          <Button size="sm" variant={stats.lessonsDone > 0 ? "secondary" : "default"} className="w-full" tabIndex={-1}>
            {stats.lessonsDone === 0 ? "Bắt đầu học" : stats.lessonsDone < stats.lessonTotal ? "Tiếp tục học" : done ? "Ôn lại" : "Làm kiểm tra"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
