import { db } from "@/lib/db";

/**
 * Runtime schema bootstrap cho SQLite.
 *
 * Tạo bảng + index đúng theo `prisma/schema.prisma` (DDL sinh bằng
 * `prisma migrate diff --from-empty --to-schema-datamodel`) nếu CSDL
 * còn trống. Nhờ đó app tự khởi tạo CSDL ở bất kỳ host nào
 * (Vercel, Render, Railway...) ngay ở request đầu tiên —
 * không cần chạy `prisma db push` hay bước cài đặt nào phía host.
 *
 * Idempotent: mọi statement dùng IF NOT EXISTS, và kết quả được
 * cache theo process (trên globalThis để sống sót qua HMR của Next dev).
 */

const globalForDbInit = globalThis as unknown as {
  __robolabSchemaReady: Promise<void> | undefined;
};

const REQUIRED_TABLES = [
  "Module",
  "Lesson",
  "Quiz",
  "Question",
  "GlossaryTerm",
  "Progress",
] as const;

const DDL_STATEMENTS: string[] = [
  `CREATE TABLE IF NOT EXISTS "Module" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "icon" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS "Lesson" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lessonId" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "minutes" INTEGER NOT NULL,
    "order" INTEGER NOT NULL,
    "blocks" TEXT NOT NULL,
    CONSTRAINT "Lesson_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "Module" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS "Quiz" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "moduleId" TEXT NOT NULL,
    CONSTRAINT "Quiz_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "Module" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS "Question" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "questionId" TEXT NOT NULL,
    "quizId" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "options" TEXT NOT NULL,
    "correctIndex" INTEGER NOT NULL,
    "explanation" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    CONSTRAINT "Question_quizId_fkey" FOREIGN KEY ("quizId") REFERENCES "Quiz" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS "GlossaryTerm" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "term" TEXT NOT NULL,
    "definition" TEXT NOT NULL,
    "category" TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS "Progress" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "learnerId" TEXT NOT NULL DEFAULT 'guest',
    "key" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "moduleSlug" TEXT NOT NULL,
    "score" INTEGER,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Module_slug_key" ON "Module"("slug")`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Lesson_lessonId_key" ON "Lesson"("lessonId")`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Quiz_moduleId_key" ON "Quiz"("moduleId")`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Question_questionId_key" ON "Question"("questionId")`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Progress_learnerId_key_key" ON "Progress"("learnerId", "key")`,
];

export function ensureSchema(): Promise<void> {
  if (!globalForDbInit.__robolabSchemaReady) {
    globalForDbInit.__robolabSchemaReady = applySchema().catch((err) => {
      globalForDbInit.__robolabSchemaReady = undefined;
      throw err;
    });
  }
  return globalForDbInit.__robolabSchemaReady;
}

async function applySchema(): Promise<void> {
  const rows = await db.$queryRawUnsafe<{ name: string }[]>(
    "SELECT name FROM sqlite_master WHERE type='table'"
  );
  const existing = new Set(rows.map((r) => r.name));
  const missing = REQUIRED_TABLES.filter((t) => !existing.has(t));

  if (missing.length === 0) return;

  for (const stmt of DDL_STATEMENTS) {
    await db.$executeRawUnsafe(stmt);
  }
}
