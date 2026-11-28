import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { ensureSeed } from "@/lib/seed";

export const dynamic = "force-dynamic";

const LEARNER_ID = "guest";

const progressSchema = z.object({
  key: z.string().min(1).max(150),
  kind: z.enum(["lesson", "quiz", "sim"]),
  moduleSlug: z.string().min(1).max(150),
  score: z.number().int().min(0).max(100).nullable().optional(),
  completed: z.boolean().optional(),
});

export async function GET() {
  try {
    await ensureSeed();
    const records = await db.progress.findMany({
      where: { learnerId: LEARNER_ID },
      orderBy: { updatedAt: "desc" },
    });
    return NextResponse.json({
      records: records.map((r) => ({
        key: r.key,
        kind: r.kind,
        moduleSlug: r.moduleSlug,
        score: r.score,
        completed: r.completed,
        updatedAt: r.updatedAt.toISOString(),
      })),
    });
  } catch (error) {
    console.error("[api/progress] GET failed:", error);
    return NextResponse.json({ error: "Khong tai duoc tien do hoc tap." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await ensureSeed();
    const parsed = progressSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Du lieu gui len khong hop le." }, { status: 400 });
    }
    const { key, kind, moduleSlug, score, completed } = parsed.data;

    const saved = await db.progress.upsert({
      where: { learnerId_key: { learnerId: LEARNER_ID, key } },
      update: {
        kind,
        moduleSlug,
        score: score ?? undefined,
        completed: completed ?? true,
      },
      create: {
        learnerId: LEARNER_ID,
        key,
        kind,
        moduleSlug,
        score: score ?? null,
        completed: completed ?? true,
      },
    });

    return NextResponse.json({
      record: {
        key: saved.key,
        kind: saved.kind,
        moduleSlug: saved.moduleSlug,
        score: saved.score,
        completed: saved.completed,
        updatedAt: saved.updatedAt.toISOString(),
      },
    });
  } catch (error) {
    console.error("[api/progress] POST failed:", error);
    return NextResponse.json({ error: "Khong luu duoc tien do, vui long thu lai." }, { status: 500 });
  }
}
