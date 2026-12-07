"use client";

import { BookOpen, FlaskConical, GraduationCap, MousePointerClick, Sparkles, TrendingUp } from "lucide-react";
import type { ApiContent, ProgressRecord } from "@/lib/types";
import type { AppTab, GoFn } from "./academy-app";
import { ModuleCard } from "./module-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getModuleStats } from "@/hooks/use-academy";

const STAT_DEFS = [
  { key: "modules", label: "Mô-đun bài học", icon: BookOpen },
  { key: "lessons", label: "Bài học ngắn gọn", icon: GraduationCap },
  { key: "questions", label: "Câu hỏi kiểm tra", icon: MousePointerClick },
  { key: "levels", label: "Cấp độ phòng lab", icon: FlaskConical },
] as const;

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Đọc bài học ngắn",
    text: "Mỗi bài 5-7 phút, viết bằng tiếng Việt dễ hiểu với ví dụ đời thường.",
  },
  {
    step: "2",
    title: "Kiểm tra ngay",
    text: "3 câu hỏi trắc nghiệm mỗi mô-đun, chọn sai cũng được giải thích tại sao.",
  },
  {
    step: "3",
    title: "Lập trình robot thật",
    text: "Điều khiển robot ảo trong phòng lab: xếp chuỗi lệnh để robot tới đích, né vật cản và thu thập đủ vật phẩm.",
  },
] as const;

interface HomeViewProps {
  content: ApiContent;
  records: ProgressRecord[];
  go: GoFn;
}

export function HomeView({ content, records, go }: HomeViewProps) {
  const lessonTotal = content.modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const questionTotal = content.modules.reduce((sum, m) => sum + m.questions.length, 0);
  const simTotal = content.simLevels.length;
  const lessonsDone = records.filter((r) => r.kind === "lesson" && r.completed).length;
  const quizPassed = records.filter((r) => r.kind === "quiz" && r.completed).length;
  const simDone = records.filter((r) => r.kind === "sim" && r.completed).length;

  const statValues: Record<(typeof STAT_DEFS)[number]["key"], number> = {
    modules: content.modules.length,
    lessons: lessonTotal,
    questions: questionTotal,
    levels: simTotal,
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-emerald-50 via-background to-background p-6 sm:p-10 dark:from-emerald-950/40 dark:via-background dark:to-background">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 hidden h-64 w-64 rounded-full bg-emerald-100 opacity-60 sm:block dark:bg-emerald-900/30"
        />
        <div className="relative max-w-2xl">
          <Badge variant="secondary" className="mb-4 gap-1.5 px-3 py-1">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Lộ trình dành cho người mới bắt đầu
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Học robotics từ con số 0, ngay trên trình duyệt
          </h1>
          <p className="mt-4 text-muted-foreground sm:text-lg">
            {content.modules.length} mô-đun bài học tiếng Việt, {questionTotal} câu hỏi kiểm tra có giải thích và
            phòng lab mô phỏng robot tương tác. Không cần phần cứng, không cần cài đặt - chỉ cần sự tò mò của bạn.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" onClick={() => go("learn", { moduleSlug: null })}>
              <BookOpen className="h-4 w-4" aria-hidden />
              Bắt đầu học
            </Button>
            <Button size="lg" variant="outline" onClick={() => go("lab")}>
              <FlaskConical className="h-4 w-4" aria-hidden />
              Thử phòng lab
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section aria-label="Thống kê khoá học" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STAT_DEFS.map((s) => (
          <Card key={s.key} className="py-4">
            <CardContent className="flex items-center gap-3 px-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <s.icon className="h-5 w-5 text-primary" aria-hidden />
              </span>
              <div>
                <p className="text-2xl font-bold leading-none">{statValues[s.key]}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Roadmap */}
      <section aria-labelledby="roadmap-heading" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 id="roadmap-heading" className="text-2xl font-bold tracking-tight">
              Lộ trình học
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Học theo thứ tự từ trên xuống - mỗi mô-đun gồm bài học và bài kiểm tra nhỏ.
            </p>
          </div>
          {lessonsDone + quizPassed + simDone > 0 && (
            <Button variant="ghost" size="sm" onClick={() => go("progress")}>
              <TrendingUp className="h-4 w-4" aria-hidden />
              Xem tiến độ
            </Button>
          )}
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
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="flex flex-col gap-4">
        <h2 id="how-heading" className="text-2xl font-bold tracking-tight">
          Học kiểu RoboLab
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {HOW_IT_WORKS.map((s) => (
            <Card key={s.step} className="py-6">
              <CardContent className="flex flex-col gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
                  {s.step}
                </span>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
