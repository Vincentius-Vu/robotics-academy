# RoboLab - Học robotics tương tác cho người mới bắt đầu

Web-app học tập đơn trang (single-route) giúp người mới bắt đầu tiếp cận robotics bằng tiếng Việt: bài học ngắn, bài kiểm tra có giải thích và phòng lab mô phỏng robot ảo ngay trên trình duyệt. Không cần phần cứng, không cần cài đặt.

## Tính năng

- **12 mô-đun - 36 bài học**: Robot là gì, Cảm biến, Cơ cấu chấp hành và động cơ, Logic điều khiển, Định vị và né vật cản, Nguồn điện và năng lượng, Robot trong công nghiệp và tương lai, Đồ án: Thiết kế robot đầu tiên, Tay robot và động học, Thị giác máy cho robot, AI và học máy cho robot, Giao tiếp và điều khiển từ xa. Nội dung viết bằng tiếng Việt dễ hiểu, kèm bảng so sánh và ví dụ đời thường.
- **Bài kiểm tra chấm điểm phía server**: 40 câu hỏi trắc nghiệm (3-4 câu/mô-đun), phản hồi từng câu kèm giải thích; đạt từ 2/3 số câu trở lên mới tính hoàn thành.
- **Phòng lab mô phỏng robot**: 14 cấp độ lưới từ 4×4 tới 9×9 có vật cản và **vật phẩm cần thu thập** (từ cấp 6). Người học "lập trình" robot bằng chuỗi lệnh (Tiến, Quay trái, Quay phải), xem robot thực hiện từng bước với animation, phát hiện va chạm, xếp hạng 1-3 sao theo số lệnh dùng (so với số lệnh tối ưu tính bằng BFS), lưu tiến độ khi tới đích.
- **Từ điển thuật ngữ**: 52 thuật ngữ phân theo chủ đề, có tìm kiếm và lọc.
- **Theo dõi tiến độ**: tổng hợp bài học / kiểm tra / cấp độ lab, điểm trung bình và 13 huân chương thành tựu.

## Stack công nghệ

| Thành phần | Công nghệ |
| --- | --- |
| Framework | Next.js 16 (App Router), TypeScript 5 |
| Giao diện | Tailwind CSS 4, shadcn/ui, Lucide Icons |
| Cơ sở dữ liệu | Prisma ORM + SQLite (bootstrap schema tự động khi chạy) |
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
    db.ts                     # Prisma client singleton (+ DATABASE_URL mặc định /tmp khi zero-config)
    db-init.ts                # Bootstrap schema SQLite runtime (DDL khớp prisma/schema.prisma)
    seed.ts                   # Seed idempotent (chạy sau ensureSchema)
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

## Chạy dự án (máy cục bộ)

```bash
# 1. Cài dependencies (Prisma client tự generate qua postinstall)
bun install

# 2. (Tuỳ chọn) Tạo .env trỏ tới SQLite — nếu bỏ qua, app tự dùng file tạm
#    và tự tạo schema + seed ở request đầu tiên, không cần db:push
# echo 'DATABASE_URL="file:./db/custom.db"' > .env
# bun run db:push

# 3. Chạy dev server tại cổng 3000
bun run dev

# Kiểm tra chất lượng code (tuỳ chọn)
bun run lint
```

CSDL được bootstrap schema + seed tự động (idempotent) ở lần gọi API đầu tiên - không cần bước thủ công nào. Xem `lib/db-init.ts` (tạo bảng theo DDL của `prisma/schema.prisma`) và `lib/seed.ts`.

## Chạy trực tiếp trên trình duyệt (deploy - không cần cài đặt gì phía người học)

Repo đã sẵn sàng **zero-config deploy**: không cần đặt biến môi trường, không cần chạy migration — server tự tạo CSDL SQLite và seed nội dung ở request đầu tiên (`DATABASE_URL` mặc định `file:/tmp/robolab.db` khi không có `.env`).

### Vercel (khuyến nghị - free, ~2 phút)

1. Truy cập [vercel.com/new](https://vercel.com/new) và đăng nhập bằng GitHub.
2. Chọn repo `Vincentius-Vu/robotics-academy` → **Import**.
3. Framework tự nhận **Next.js**; giữ nguyên mọi thiết lập (không cần env var) → **Deploy**.
4. Nhận URL công khai dạng `robotics-academy.vercel.app` — chia sẻ link cho người học, mở trình duyệt là học được.
5. Mỗi lần push lên `main`, Vercel tự deploy lại.

### Render / Railway (giữ server dài hạn)

- **Render**: New → Web Service → connect repo `robotics-academy`; Build `bun install && bun run build`; Start `bun run start`. Không cần env var.
- **Railway**: New Project → Deploy from GitHub repo; dùng preset Bun/Node, scripts mặc định.

### Lưu ý về dữ liệu khi deploy serverless (Vercel)

- Hệ thống file của AWS Lambda là tạm thời: khi instance lạnh đi ngủ, tiến độ học (learner `guest`) sẽ reset về 0 và CSDL tự bootstrap lại - ổn cho demo/giáo dục vì nội dung luôn đầy đủ.
- Muốn tiến độ bền vững: đặt `DATABASE_URL` trỏ tới một CSDL dùng chung (Turso/libSQL, Neon Postgres...) thay SQLite tạm — chỉ cần đổi `provider` trong `prisma/schema.prisma` cho phù hợp.

## API

| Phương thức | Đường dẫn | Mô tả |
| --- | --- | --- |
| GET | `/api/content` | Trả về mô-đun, bài học, câu hỏi (không kèm đáp án), thuật ngữ, cấp độ lab |
| POST | `/api/quiz/grade` | Nhận đáp án, chấm điểm, trả kết quả + giải thích, lưu tiến độ |
| GET | `/api/progress` | Danh sách bản ghi tiến độ học viên |
| POST | `/api/progress` | Cập nhật/tạo tiến độ (bài học hoàn thành, kiểm tra, cấp độ lab) |

## Giấy phép

Dự án demo phục vụ mục đích giáo dục.
