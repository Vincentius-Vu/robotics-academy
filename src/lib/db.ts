import { PrismaClient } from '@prisma/client'

// Zero-config deploy: trên host serverless (Vercel, Render...) không có file .env,
// mặc định SQLite đặt tại /tmp — thư mục duy nhất ghi được trên AWS Lambda.
// CSDL được bootstrap schema + seed tự động ở request đầu tiên (xem lib/db-init.ts).
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:/tmp/robolab.db'
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
