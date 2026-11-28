import { NextResponse } from "next/server";
import type { ApiContent, ApiModule, ContentBlock, ModuleColor, ModuleIcon } from "@/lib/types";
import { academyContent } from "@/data/content";
import { db } from "@/lib/db";
import { ensureSeed } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureSeed();

    const modules = await db.module.findMany({
      orderBy: { order: "asc" },
      include: {
        lessons: { orderBy: { order: "asc" } },
        quiz: { include: { questions: { orderBy: { order: "asc" } } } },
      },
    });
    const glossary = await db.glossaryTerm.findMany({ orderBy: [{ category: "asc" }, { term: "asc" }] });

    const payload: ApiContent = {
      modules: modules.map(
        (m): ApiModule => ({
          slug: m.slug,
          title: m.title,
          description: m.description,
          icon: m.icon as ModuleIcon,
          color: m.color as ModuleColor,
          order: m.order,
          lessons: m.lessons.map((l) => ({
            id: l.lessonId,
            title: l.title,
            minutes: l.minutes,
            blocks: JSON.parse(l.blocks) as ContentBlock[],
          })),
          questions: (m.quiz?.questions ?? []).map((q) => ({
            id: q.questionId,
            text: q.text,
            options: JSON.parse(q.options) as string[],
          })),
        })
      ),
      glossary: glossary.map((g) => ({ term: g.term, definition: g.definition, category: g.category })),
      simLevels: academyContent.simLevels,
    };

    return NextResponse.json(payload);
  } catch (error) {
    console.error("[api/content] GET failed:", error);
    return NextResponse.json({ error: "Khong tai duoc noi dung khoa hoc." }, { status: 500 });
  }
}
