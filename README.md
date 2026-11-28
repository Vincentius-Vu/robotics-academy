# RoboLab - Học robotics tương tác cho người mới bắt đầu

Web-app học tập đơn trang (single-route) giúp người mới bắt đầu tiếp cận robotics bằng tiếng Việt: bài học ngắn, bài kiểm tra có giải thích và phòng lab mô phỏng robot ảo ngay trên trình duyệt. Không cần phần cứng, không cần cài đặt.

## Tính năng

- **5 mô-đun - 10 bài học**: Robot là gì, Cảm biến, Cơ cấu chấp hành và động cơ, Logic điều khiển, Định vị và né vật cản. Nội dung viết bằng tiếng Việt dễ hiểu, kèm bảng so sánh và ví dụ đời thường.
- **Bài kiểm tra chấm điểm phía server**: 15 câu hỏi trắc nghiệm, phản hồi từng câu kèm giải thích; đạt từ 2/3 câu trở lên mới tính hoàn thành.
- **Phòng lab mô phỏng robot**: 5 cấp độ lưới có vật cản. Người học "lập trình" robot bằng chuỗi lệnh (Tiến, Quay trái, Quay phải), xem robot thực hiện từng bước với animation, phát hiện va chạm, lưu tiến độ khi tới đích.
- **Từ điển thuật ngữ**: 18 thuật ngữ phân theo chủ đề, có tìm kiếm và lọc.
- **Theo dõi tiến độ**: tổng hợp bài học / kiểm tra / cấp độ lab, điểm trung bình và 6 huân chương thành tựu.

## Stack công nghệ

| Thành phần | Công nghệ |
| --- | --- |
| Framework | Next.js 16 (App Router), TypeScript 5 |
| Giao diện | Tailwind CSS 4, shadcn/ui, Lucide Icons |
| Cơ sở dữ liệu | Prisma ORM + SQLite |
| Quản lý trạng thái server | TanStack Query v5 |
| Kiểm định | ESLint, kiểm thử E2E bằng agent-browser |

## Kiến trúc

```
src/
  app/
    page.tsx                  # Entry duy nhất - AcademyApp (shell + điều hướng state)
    api/
      content/route.ts        # GET  - nội dung khoá học (tự seed lần đầu)
      quiz/grade/route.ts     # POST - chấm điểm + lưu tiến độ
      progress/route.ts       # GET/POST - tiến độ học viên
  components/academy/         # 11 component UI (view + simulator + module card/icon)
  data/content.ts             # Toàn bộ nội dung giảng dạy tiếng Việt (nguồn seed)
  hooks/use-academy.ts        # TanStack Query hooks + helpers trình bày
  lib/
    db.ts                     # Prisma client singleton
    seed.ts                   # Seed idempotent
    types.ts                  # Kiểu dữ liệu dùng chung (domain + DTO)
prisma/schema.prisma          # Module, Lesson, Quiz, Question, GlossaryTerm, Progress
```

Mô hình dữ liệu: `Module 1-n Lesson`, `Module 1-1 Quiz 1-n Question`, `GlossaryTerm`, `Progress` (unique theo `learnerId + key`, dạng `lesson:<id>` / `quiz:<slug>` / `sim:<levelId>`).

## Pipeline xây dựng đa agent

Dự án được điều phối như một pipeline 7 stage, mỗi stage để lại commit riêng trên GitHub:

| Stage | Nhiệm vụ | Thực thi bởi |
| --- | --- | --- |
| 1 | Khảo sát môi trường, xác định danh tính GitHub | Orchestrator |
| 2 | Kiểu dữ liệu dùng chung + Prisma schema + db push | Orchestrator |
| 3-a | Soạn giáo trình tiếng Việt (`content.ts`) | Subagent `general-purpose` |
| 3-b | Component RobotSimulator | Subagent `full-stack-developer` |
| 4 | Tầng API + seed idempotent | Orchestrator |
| 5 | Frontend shell, các view, tích hợp simulator | Orchestrator |
| 6 | Lint + chạy dev + kiểm thử E2E agent-browser (home, lesson, quiz, lab success/crash, glossary, progress, mobile, footer) | Orchestrator |
| 7 | Đồng bộ GitHub: staged commits, feature branch, Pull Request, merge | Orchestrator + GitHub plugin |

## Chạy dự án

```bash
# 1. Tạo file .env chỉ tới SQLite (bắt buộc trước khi db:push)
echo 'DATABASE_URL="file:./db/custom.db"' > .env

# 2. Cài dependencies và đồng bộ schema Prisma vào SQLite
bun install
bun run db:push

# 3. Chạy dev server tại cổng 3000
bun run dev

# Kiểm tra chất lượng code (tuỳ chọn)
bun run lint
```

Nội dung học được seed tự động (idempotent) ở lần gọi API đầu tiên - không cần bước seed thủ công.

## API

| Phương thức | Đường dẫn | Mô tả |
| --- | --- | --- |
| GET | `/api/content` | Trả về mô-đun, bài học, câu hỏi (không kèm đáp án), thuật ngữ, cấp độ lab |
| POST | `/api/quiz/grade` | Nhận đáp án, chấm điểm, trả kết quả + giải thích, lưu tiến độ |
| GET | `/api/progress` | Danh sách bản ghi tiến độ học viên |
| POST | `/api/progress` | Cập nhật/tạo tiến độ (bài học hoàn thành, kiểm tra, cấp độ lab) |

## Giấy phép

Dự án demo phục vụ mục đích giáo dục.
