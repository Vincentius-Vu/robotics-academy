"use client";

import { ArrowLeft, CheckCircle2, Circle, Clock, ListChecks, FileQuestion, Target } from "lucide-react";
import type { ApiContent, ApiModule, ProgressRecord } from "@/lib/types";
import type { AppTab, GoFn } from "./academy-app";
import { ModuleCard } from "./module-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getModuleColor, getModuleStats } from "@/hooks/use-academy";
import { ModuleIcon } from "./module-icon";
import { cn } from "@/lib/utils";

interface LearnViewProps {
  content: ApiContent;
  records: ProgressRecord[];
  moduleSlug: string | null;
  go: GoFn;
}

export function LearnView({ content, records, moduleSlug, go }: LearnViewProps) {
  const active: ApiModule | undefined = moduleSlug
    ? content.modules.find((m) => m.slug === moduleSlug)
    : undefined;

  if (!active) {
    return (
      <div className="flex flex-col gap-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Lộ trình học</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Chọn một mô-đun để bắt đầu. Gợi ý: đi theo thứ tự để không bỏ lỡ kiến thức nền.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {content.modules.map((m) => (
            <ModuleCard
              key={m.slug}
              module={m}
              stats={getModuleStats(records, m.slug, m.lessons.length)}
              onStart={() => go("learn", { moduleSlug: m.slug })}
            />
          ))}
        </div>
      </div>
    );
  }

  const color = getModuleColor(active.color);
  const stats = getModuleStats(records, active.slug, active.lessons.length);
  const allLessonsDone = stats.lessonsDone === stats.lessonTotal;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <Button variant="ghost" size="sm" className="mb-3 -ml-2" onClick={() => go("learn", { moduleSlug: null })}>
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Tất cả mô-đun
        </Button>
        <Card className="py-6">
          <CardHeader className="flex-row items-center gap-4">
            <span className={cn("flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl", color.iconBg)}>
              <ModuleIcon icon={active.icon} className={cn("h-7 w-7", color.iconFg)} />
            </span>
            <div>
              <CardTitle className="text-xl">{active.title}</CardTitle>
              <CardDescription className="mt-1.5">{active.description}</CardDescription>
            </div>
          </CardHeader>
        </Card>
      </div>

      <Card className="py-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <ListChecks className="h-5 w-5 text-primary" aria-hidden />
            Bài học ({stats.lessonsDone}/{stats.lessonTotal} hoàn thành)
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {active.lessons.map((lesson, i) => {
            const done = records.some(
              (r) => r.kind === "lesson" && r.key === `lesson:${lesson.id}` && r.completed
            );
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => go("learn", { lessonId: lesson.id })}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-colors hover:bg-muted/60",
                  done && "border-emerald-200 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/30"
                )}
                aria-label={`Mở bài học ${i + 1}: ${lesson.title}${done ? " (đã hoàn thành)" : ""}`}
              >
                {done ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">
                    {i + 1}. {lesson.title}
                  </span>
                </span>
                <Badge variant="secondary" className="shrink-0 gap-1">
                  <Clock className="h-3 w-3" aria-hidden />
                  {lesson.minutes} phút
                </Badge>
              </button>
            );
          })}
        </CardContent>
      </Card>

      <Card className="py-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileQuestion className="h-5 w-5 text-primary" aria-hidden />
            Bài kiểm tra mô-đun
          </CardTitle>
          <CardDescription>
            {active.questions.length} câu hỏi trắc nghiệm. Cần đúng ít nhất 2/3 để được tính hoàn thành.
            {stats.quizScore !== null && ` Điểm tốt nhất của bạn: ${stats.quizScore}%.`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => go("learn", { quizSlug: active.slug })} disabled={!allLessonsDone}>
            <Target className="h-4 w-4" aria-hidden />
            {allLessonsDone ? "Làm bài kiểm tra" : "Học hết bài trước khi kiểm tra"}
          </Button>
        </CardContent>
      </Card>

      <Separator />

      <div className="flex justify-between gap-3">
        {(() => {
          const idx = content.modules.findIndex((m) => m.slug === active.slug);
          const prev = content.modules[idx - 1];
          const next = content.modules[idx + 1];
          return (
            <>
              {prev ? (
                <Button variant="outline" onClick={() => go("learn", { moduleSlug: prev.slug })}>
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                  {prev.title}
                </Button>
              ) : (
                <span />
              )}
              {next && (
                <Button variant="outline" onClick={() => go("learn", { moduleSlug: next.slug })}>
                  {next.title}
                  <ArrowLeft className="h-4 w-4 rotate-180" aria-hidden />
                </Button>
              )}
            </>
          );
        })()}
      </div>
    </div>
  );
}
