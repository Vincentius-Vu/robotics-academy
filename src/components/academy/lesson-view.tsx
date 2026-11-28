"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, CircleDashed, Clock, Lightbulb, RotateCcw } from "lucide-react";
import type { ApiContent, ContentBlock, ProgressRecord } from "@/lib/types";
import type { GoFn } from "./academy-app";
import { toast } from "@/hooks/use-toast";
import { useSaveProgress } from "@/hooks/use-academy";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface LessonViewProps {
  content: ApiContent;
  records: ProgressRecord[];
  lessonId: string;
  go: GoFn;
}

function BlockRenderer({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className="leading-relaxed text-foreground/90">{block.text}</p>;
    case "heading":
      return <h3 className="mt-1 text-lg font-semibold">{block.text}</h3>;
    case "list":
      return (
        <ul className="flex flex-col gap-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2">
              <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span className="leading-relaxed text-foreground/90">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "tip":
      return (
        <div className="flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
          <Lightbulb className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
          <p className="text-sm leading-relaxed text-emerald-900 dark:text-emerald-200">{block.text}</p>
        </div>
      );
    case "example":
      return (
        <div className="rounded-xl border bg-muted/40 p-4">
          <p className="mb-2 text-sm font-semibold">{block.title}</p>
          <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-relaxed text-foreground/90">
            {block.text}
          </pre>
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                {block.headers.map((h, i) => (
                  <TableHead key={i}>{h}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {block.rows.map((row, ri) => (
                <TableRow key={ri}>
                  {row.map((cell, ci) => (
                    <TableCell key={ci}>{cell}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      );
    default:
      return null;
  }
}

export function LessonView({ content, records, lessonId, go }: LessonViewProps) {
  const save = useSaveProgress();

  const entries = content.modules.flatMap((m) => m.lessons.map((lesson) => ({ module: m, lesson })));
  const idx = entries.findIndex((e) => e.lesson.id === lessonId);

  if (idx === -1) {
    return (
      <Card className="py-6">
        <CardContent className="flex flex-col items-center gap-3 text-center">
          <p className="text-muted-foreground">Không tìm thấy bài học này.</p>
          <Button variant="outline" onClick={() => go("learn", { moduleSlug: null })}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Về danh sách bài học
          </Button>
        </CardContent>
      </Card>
    );
  }

  const { module: m, lesson } = entries[idx];
  const prev = entries[idx - 1];
  const next = entries[idx + 1];
  const completed = records.some((r) => r.kind === "lesson" && r.key === `lesson:${lesson.id}` && r.completed);

  const toggleComplete = () => {
    save.mutate(
      { key: `lesson:${lesson.id}`, kind: "lesson", moduleSlug: m.slug, completed: !completed },
      {
        onSuccess: () => {
          toast({
            title: completed ? "Đã bỏ đánh dấu hoàn thành" : "Đã hoàn thành bài học",
            description: completed ? undefined : "Tiến độ của bạn đã được lưu lại.",
          });
        },
        onError: (e) => {
          toast({
            title: "Không lưu được tiến độ",
            description: e instanceof Error ? e.message : "Vui lòng thử lại.",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" size="sm" className="-ml-2" onClick={() => go("learn", { moduleSlug: m.slug })}>
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Về mô-đun: {m.title}
        </Button>
        <Badge variant="secondary" className="gap-1">
          <Clock className="h-3 w-3" aria-hidden />
          {lesson.minutes} phút đọc
        </Badge>
      </div>

      <Card className="py-6">
        <CardContent className="flex flex-col gap-5">
          <div>
            <p className="text-sm text-muted-foreground">
              Mô-đun {m.order}: {m.title} - Bài {idx - entries.findIndex((e) => e.module.slug === m.slug) + 1}
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight">{lesson.title}</h1>
          </div>
          <Separator />
          <div className="flex flex-col gap-4">
            {lesson.blocks.map((block, i) => (
              <BlockRenderer key={i} block={block} />
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {prev ? (
          <Button variant="outline" onClick={() => go("learn", { lessonId: prev.lesson.id })}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Bài trước
          </Button>
        ) : (
          <span />
        )}
        <Button
          onClick={toggleComplete}
          disabled={save.isPending}
          variant={completed ? "secondary" : "default"}
          aria-pressed={completed}
        >
          {completed ? (
            <>
              <RotateCcw className="h-4 w-4" aria-hidden />
              Bỏ đánh dấu
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              Đánh dấu hoàn thành
            </>
          )}
        </Button>
        {next ? (
          <Button variant="outline" onClick={() => go("learn", { lessonId: next.lesson.id })}>
            Bài tiếp theo
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        ) : (
          <span />
        )}
      </div>

      {completed && next && (
        <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <CircleDashed className="h-4 w-4" aria-hidden />
          Giỏi lắm! Tiếp tục với "{next.lesson.title}" nhé.
        </p>
      )}
    </div>
  );
}
