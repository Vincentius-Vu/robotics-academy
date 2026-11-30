"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ProgressKind, ProgressRecord } from "@/lib/types";

export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `Yêu cầu thất bại (${res.status})`);
  }
  return (await res.json()) as T;
}

export function useContent() {
  return useQuery<import("@/lib/types").ApiContent>({
    queryKey: ["content"],
    queryFn: () => fetchJson<import("@/lib/types").ApiContent>("/api/content"),
    staleTime: 5 * 60 * 1000,
  });
}

export interface ProgressQuery {
  records: ProgressRecord[];
}

export function useProgress() {
  return useQuery<ProgressQuery>({
    queryKey: ["progress"],
    queryFn: () => fetchJson<ProgressQuery>("/api/progress"),
  });
}

export interface ProgressInput {
  key: string;
  kind: ProgressKind;
  moduleSlug: string;
  score?: number | null;
  completed?: boolean;
}

export function useSaveProgress() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: ProgressInput) =>
      fetchJson<{ record: ProgressRecord }>("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["progress"] }),
  });
}

export interface QuizGradeResponse {
  results: { questionId: string; correct: boolean; correctIndex: number; explanation: string }[];
  score: number;
  correctCount: number;
  total: number;
  passed: boolean;
}

export function useSubmitQuiz() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: { moduleId: string; answers: { questionId: string; answerIndex: number }[] }) =>
      fetchJson<QuizGradeResponse>("/api/quiz/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["progress"] }),
  });
}

// ---------- Presentation helpers ----------

export interface ModuleColorStyle {
  iconBg: string;
  iconFg: string;
  bar: string;
  chip: string;
}

export const moduleColorMap: Record<string, ModuleColorStyle> = {
  emerald: {
    iconBg: "bg-emerald-100 dark:bg-emerald-950",
    iconFg: "text-emerald-700 dark:text-emerald-300",
    bar: "bg-emerald-500",
    chip: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  },
  amber: {
    iconBg: "bg-amber-100 dark:bg-amber-950",
    iconFg: "text-amber-700 dark:text-amber-300",
    bar: "bg-amber-500",
    chip: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  },
  rose: {
    iconBg: "bg-rose-100 dark:bg-rose-950",
    iconFg: "text-rose-700 dark:text-rose-300",
    bar: "bg-rose-500",
    chip: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
  },
  violet: {
    iconBg: "bg-violet-100 dark:bg-violet-950",
    iconFg: "text-violet-700 dark:text-violet-300",
    bar: "bg-violet-500",
    chip: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300",
  },
  teal: {
    iconBg: "bg-teal-100 dark:bg-teal-950",
    iconFg: "text-teal-700 dark:text-teal-300",
    bar: "bg-teal-500",
    chip: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300",
  },
  orange: {
    iconBg: "bg-orange-100 dark:bg-orange-950",
    iconFg: "text-orange-700 dark:text-orange-300",
    bar: "bg-orange-500",
    chip: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
  },
  fuchsia: {
    iconBg: "bg-fuchsia-100 dark:bg-fuchsia-950",
    iconFg: "text-fuchsia-700 dark:text-fuchsia-300",
    bar: "bg-fuchsia-500",
    chip: "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950 dark:text-fuchsia-300",
  },
  lime: {
    iconBg: "bg-lime-100 dark:bg-lime-950",
    iconFg: "text-lime-700 dark:text-lime-300",
    bar: "bg-lime-500",
    chip: "bg-lime-100 text-lime-800 dark:bg-lime-950 dark:text-lime-300",
  },
  yellow: {
    iconBg: "bg-yellow-100 dark:bg-yellow-950",
    iconFg: "text-yellow-700 dark:text-yellow-300",
    bar: "bg-yellow-500",
    chip: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300",
  },
  green: {
    iconBg: "bg-green-100 dark:bg-green-950",
    iconFg: "text-green-700 dark:text-green-300",
    bar: "bg-green-500",
    chip: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
  },
  red: {
    iconBg: "bg-red-100 dark:bg-red-950",
    iconFg: "text-red-700 dark:text-red-300",
    bar: "bg-red-500",
    chip: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
  },
  pink: {
    iconBg: "bg-pink-100 dark:bg-pink-950",
    iconFg: "text-pink-700 dark:text-pink-300",
    bar: "bg-pink-500",
    chip: "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300",
  },
};

export function getModuleColor(color: string): ModuleColorStyle {
  return moduleColorMap[color] ?? moduleColorMap.emerald;
}

export interface ModuleStats {
  lessonsDone: number;
  lessonTotal: number;
  quizCompleted: boolean;
  quizScore: number | null;
}

export function getModuleStats(records: ProgressRecord[], moduleSlug: string, lessonTotal: number): ModuleStats {
  const lessonsDone = records.filter(
    (r) => r.kind === "lesson" && r.moduleSlug === moduleSlug && r.completed
  ).length;
  const quizRec = records.find((r) => r.kind === "quiz" && r.moduleSlug === moduleSlug);
  return {
    lessonsDone,
    lessonTotal,
    quizCompleted: quizRec?.completed ?? false,
    quizScore: quizRec?.score ?? null,
  };
}
