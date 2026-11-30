import { db } from "@/lib/db";
import { ensureSchema } from "@/lib/db-init";
import { academyContent } from "@/data/content";

let seedPromise: Promise<void> | null = null;

/**
 * Lesson id that only exists in the latest curriculum revision.
 * If the DB has modules but this id is missing, the stored curriculum
 * is outdated -> wipe curriculum tables (Progress is preserved) and reseed.
 */
const CURRICULUM_SENTINEL_LESSON = "l-giao-tiep-3";
/** Glossary term that only exists in the latest revision. Same idea. */
const GLOSSARY_SENTINEL_TERM = "Mạng neuron nhân tạo";

/**
 * Idempotent seed of the curriculum into the database.
 * Safe to call on every API request; actual seeding runs once per process
 * (and is guarded by row counts, so a restart never duplicates data).
 */
export function ensureSeed(): Promise<void> {
  if (!seedPromise) {
    seedPromise = doSeed().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}

async function doSeed(): Promise<void> {
  // Bootstrap schema trước (tạo bảng nếu CSDL trống) — cho phép deploy
  // zero-config mà không cần chạy `prisma db push` trên host.
  await ensureSchema();

  const moduleCount = await db.module.count();

  // Content-version gate: curriculum cũ (chưa có bài học mới nhất) -> dựng lại.
  if (moduleCount > 0) {
    const sentinel = await db.lesson.findUnique({
      where: { lessonId: CURRICULUM_SENTINEL_LESSON },
      select: { id: true },
    });
    if (!sentinel) {
      await db.question.deleteMany();
      await db.quiz.deleteMany();
      await db.lesson.deleteMany();
      await db.module.deleteMany();
    }
  }

  if (await db.module.count() === 0) {
    for (const m of academyContent.modules) {
      await db.module.create({
        data: {
          slug: m.slug,
          title: m.title,
          description: m.description,
          icon: m.icon,
          color: m.color,
          order: m.order,
          lessons: {
            create: m.lessons.map((l, i) => ({
              lessonId: l.id,
              title: l.title,
              minutes: l.minutes,
              order: i + 1,
              blocks: JSON.stringify(l.blocks),
            })),
          },
          quiz: {
            create: {
              questions: {
                create: m.quiz.map((q, i) => ({
                  questionId: q.id,
                  text: q.text,
                  options: JSON.stringify(q.options),
                  correctIndex: q.correctIndex,
                  explanation: q.explanation,
                  order: i + 1,
                })),
              },
            },
          },
        },
      });
    }
  }

  const glossaryCount = await db.glossaryTerm.count();
  if (glossaryCount > 0) {
    const glossarySentinel = await db.glossaryTerm.findFirst({
      where: { term: GLOSSARY_SENTINEL_TERM },
      select: { id: true },
    });
    if (!glossarySentinel) {
      await db.glossaryTerm.deleteMany();
    }
  }
  if (await db.glossaryTerm.count() === 0) {
    await db.glossaryTerm.createMany({ data: academyContent.glossary });
  }
}
