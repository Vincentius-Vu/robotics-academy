"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  AlertCircle,
  BookMarked,
  BookOpen,
  Bot,
  FlaskConical,
  Home,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ApiContent, ProgressRecord } from "@/lib/types";
import { useContent, useProgress } from "@/hooks/use-academy";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { HomeView } from "./home-view";
import { LearnView } from "./learn-view";
import { LessonView } from "./lesson-view";
import { QuizView } from "./quiz-view";
import { GlossaryView } from "./glossary-view";
import { ProgressView } from "./progress-view";
import { LabView } from "./lab-view";
import { cn } from "@/lib/utils";

export type AppTab = "home" | "learn" | "lab" | "glossary" | "progress";

export interface NavState {
  tab: AppTab;
  moduleSlug: string | null;
  lessonId: string | null;
  quizSlug: string | null;
}

export type GoFn = (tab: AppTab, extra?: Partial<Omit<NavState, "tab">>) => void;

const NAV_ITEMS: { id: AppTab; label: string; icon: LucideIcon }[] = [
  { id: "home", label: "Trang chủ", icon: Home },
  { id: "learn", label: "Bài học", icon: BookOpen },
  { id: "lab", label: "Phòng lab", icon: FlaskConical },
  { id: "glossary", label: "Thuật ngữ", icon: BookMarked },
  { id: "progress", label: "Tiến độ", icon: TrendingUp },
];

export function AcademyApp() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1 } },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <AcademyShell />
    </QueryClientProvider>
  );
}

function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Đang tải nội dung">
      <Skeleton className="h-44 w-full rounded-3xl" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 rounded-xl" />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-56 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <Card className="mx-auto max-w-lg py-8">
      <CardContent className="flex flex-col items-center gap-3 text-center">
        <AlertCircle className="h-10 w-10 text-destructive" aria-hidden />
        <p className="font-semibold">Không tải được nội dung khoá học</p>
        <p className="text-sm text-muted-foreground">
          Có thể máy chủ đang bận hoặc mất kết nối. Vui lòng thử lại.
        </p>
        <Button onClick={onRetry}>
          <RefreshCw className="h-4 w-4" aria-hidden />
          Thử lại
        </Button>
      </CardContent>
    </Card>
  );
}

function AcademyShell() {
  const [nav, setNav] = useState<NavState>({ tab: "home", moduleSlug: null, lessonId: null, quizSlug: null });
  const contentQuery = useContent();
  const progressQuery = useProgress();

  const go: GoFn = (tab, extra) => {
    setNav((prev) => ({ ...prev, tab, moduleSlug: null, lessonId: null, quizSlug: null, ...extra }));
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const content: ApiContent | undefined = contentQuery.data;
  const records: ProgressRecord[] = progressQuery.data?.records ?? [];

  let body: React.ReactNode;
  if (contentQuery.isLoading || progressQuery.isLoading) {
    body = <LoadingSkeleton />;
  } else if (contentQuery.error || !content) {
    body = <ErrorState onRetry={() => contentQuery.refetch()} />;
  } else if (nav.tab === "home") {
    body = <HomeView content={content} records={records} go={go} />;
  } else if (nav.tab === "lab") {
    body = <LabView content={content} records={records} />;
  } else if (nav.tab === "glossary") {
    body = <GlossaryView content={content} />;
  } else if (nav.tab === "progress") {
    body = <ProgressView content={content} records={records} go={go} />;
  } else if (nav.quizSlug) {
    body = <QuizView content={content} moduleSlug={nav.quizSlug} onBack={() => go("learn", { moduleSlug: nav.quizSlug })} />;
  } else if (nav.lessonId) {
    body = <LessonView content={content} records={records} lessonId={nav.lessonId} go={go} />;
  } else {
    body = <LearnView content={content} records={records} moduleSlug={nav.moduleSlug} go={go} />;
  }

  const navButton = (item: (typeof NAV_ITEMS)[number]) => {
    const active = nav.tab === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => go(item.id)}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
          active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        <item.icon className="h-4 w-4" aria-hidden />
        {item.label}
      </button>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => go("home")}
            className="flex items-center gap-2.5 text-left"
            aria-label="RoboLab - về trang chủ"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Bot className="h-6 w-6" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-bold tracking-tight">RoboLab</span>
              <span className="hidden text-xs text-muted-foreground sm:block">Robotics cho người mới bắt đầu</span>
            </span>
          </button>
          <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(navButton)}
          </nav>
        </div>
        <nav
          aria-label="Điều hướng chính"
          className="flex gap-1 overflow-x-auto border-t px-3 py-2 md:hidden"
        >
          {NAV_ITEMS.map(navButton)}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">{body}</main>

      <footer className="mt-auto border-t bg-muted/40">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-sm text-muted-foreground sm:flex-row">
          <p className="flex items-center gap-2">
            <Bot className="h-4 w-4" aria-hidden />
            RoboLab - học robotics tương tác cho người mới bắt đầu
          </p>
          <p>Dự án demo pipeline đa agent - mã nguồn lưu trữ trên GitHub</p>
        </div>
      </footer>
    </div>
  );
}
