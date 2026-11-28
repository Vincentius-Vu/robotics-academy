import { NextResponse } from "next/server";
import { z } from "zod";
import type { GradeResult } from "@/lib/types";
import { db } from "@/lib/db";
import { ensureSeed } from "@/lib/seed";

export const dynamic = "force-dynamic";

const gradeSchema = z.object({
  moduleId: z.string().min(1).max(120),
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1).max(120),
        answerIndex: z.number().int().min(0).max(9),
      })
    )
    .max(50),
});

const PASS_THRESHOLD = 66; // percent

export async function POST(req: Request) {
  try {
    await ensureSeed();

    const parsed = gradeSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Du lieu gui len khong hop le." }, { status: 400 });
    }
    const { moduleId, answers } = parsed.data;

    const moduleData = await db.module.findUnique({
      where: { slug: moduleId },
      include: { quiz: { include: { questions: { orderBy: { order: "asc" } } } } },
    });

    if (!moduleData?.quiz) {
      return NextResponse.json({ error: "Khong tim thay bai kiem tra cho mo-un nay." }, { status: 404 });
    }

    const answerMap = new Map(answers.map((a) => [a.questionId, a.answerIndex]));

    const results: GradeResult[] = moduleData.quiz.questions.map((q) => {
      const answerIndex = answerMap.get(q.questionId);
      return {
        questionId: q.questionId,
        correct: answerIndex === q.correctIndex,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      };
    });

    const total = results.length;
    const correctCount = results.filter((r) => r.correct).length;
    const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = score >= PASS_THRESHOLD && correctCount > 0;

    await db.progress.upsert({
      where: { learnerId_key: { learnerId: "guest", key: `quiz:${moduleId}` } },
      update: { kind: "quiz", moduleSlug: moduleId, score, completed: passed },
      create: { learnerId: "guest", key: `quiz:${moduleId}`, kind: "quiz", moduleSlug: moduleId, score, completed: passed },
    });

    return NextResponse.json({ results, score, correctCount, total, passed });
  } catch (error) {
    console.error("[api/quiz/grade] POST failed:", error);
    return NextResponse.json({ error: "Cham bai that bai, vui long thu lai." }, { status: 500 });
  }
}
