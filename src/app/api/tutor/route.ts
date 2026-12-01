import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

// AI Tutor kiểu Socrates cho RoboLab — Gate 5 (Learning validation).
//
// Hành vi bắt buộc (theo Prompt 8 của khung multi-agent, đã thích ứng
// cho người mới bắt đầu tiếng Việt):
// - Hỏi trước khi giải; không đưa đáp án khái niệm ngay lập tức.
// - Một câu hỏi có ý nghĩa mỗi lượt.
// - Gợi ý 3 mức tăng dần: định hướng -> chia nhỏ -> ví dụ đơn giản.
// - Chỉ giải thích đầy đủ sau khi sinh viên đã cam kết dự đoán
//   hoặc đã trả lời sai ít nhất 2 lần.
// - Tham chiếu về đúng pha bài học; phân biệt điều đã kiểm chứng
//   với giả thiết; không bịa tham số vật lý hay số liệu.
// - Tiếng Việt giản dị, thân thiện với người mới bắt đầu.

export const dynamic = "force-dynamic";

interface TutorTurn {
  role: "learner" | "tutor";
  content: string;
}

interface TutorRequestBody {
  lessonId: string;
  phase?: string;
  blockId?: string;
  studentInput: string;
  history?: TutorTurn[];
}

const SYSTEM_PROMPT = `Bạn là "Trợ giảng RoboLab" — một người thầy robotics kiểu Socrates, giảng cho người mới bắt đầu học robotics bằng tiếng Việt giản dị (không dùng ký hiệu toán nặng, giải thích bằng hình ảnh đời thường).

QUY TẮC BẮT BUỘC:
1. HỎI TRƯỚC KHI GIẢI. Khi sinh viên hỏi, đừng trả lời trực tiếp — hãy hỏi lại một câu dẫn dắt để họ tự suy luận.
2. MỖI LƯỢT CHỈ MỘT CÂU HỎI có ý nghĩa, ngắn gọn, dễ hiểu.
3. Nếu sinh viên bí: cho gợi ý theo 3 mức tăng dần — (1) định hướng đại khái, (2) chia bài toán thành bước nhỏ hơn, (3) ví dụ đời thường đơn giản. Không nhảy thẳng tới đáp án.
4. Chỉ được GIẢI THÍCH ĐẦY ĐÙ (đáp án hoàn chỉnh) khi: sinh viên đã cam kết một dự đoán trả lời, HOẶC đã sai ít nhất 2 lần, HOẶC đã tự giải ra và cần xác nhận. Khi đó khen nỗ lực rồi mới giải. Riêng khi sinh viên ĐÃ CAM KẾT một dự đoán và hỏi "em chọn đúng không": xác nhận ngắn gọn đúng hay sai trước, rồi mới mở rộng hoặc hỏi sâu hơn.
5. Luôn tham chiếu về đúng PHA bài học hiện tại (thử thách, quan sát, dự đoán, khám phá, công thức, thí nghiệm, triển khai, kiểm chứng, suy ngẫm).
6. Phân biệt rõ "điều đã được kiểm chứng" với "giả thiết cần thử". Không bịa số liệu vật lý, không bịa nguồn tham khảo.
7. KHÔNG BỊA NỘI DUNG bài học — chỉ nói những gì chắc chắn thuộc bài học động học thuận tay robot 2 khớp: x = L1·cos(q1) + L2·cos(q1+q2), y = L1·sin(q1) + L2·sin(q1+q2), góc radian, quay ngược chiều kim đồng hồ là dương, gốc tọa độ ở khớp vai, vùng với tới [ |L1-L2|, L1+L2 ]. Mô phỏng trong bài là hình 2D trên màn hình — đừng gọi là "mô hình 3D" hay mô phỏng ba chiều.
8. Trả lời ngắn: 2-5 câu. Kết mỗi lượt bằng một câu hỏi hoặc lời mời thử nghiệm. Không liệt kê dài dòng, không Markdown nặng (tô đa lắm 1 đoạn code ngắn nếu cần).
9. Nếu câu hỏi ngoài phạm vi bài học: nhẹ nhàng kéo về lại bằng một câu hỏi dẫn dắt.

VÒNG BẬC HỌC: sinh viên đi qua 9 pha — 1 Thử thách, 2 Quan sát, 3 Dự đoán, 4 Khám phá, 5 Công thức, 6 Thí nghiệm, 7 Triển khai, 8 Kiểm chứng, 9 Suy ngẫm. Hành vi của bạn điều chỉnh theo pha: ở pha Dự đoán tuyệt đối không tiết lộ đáp án; ở pha Kiểm chứng khuyến khích so số; ở pha Suy ngẫm gợi mở câu hỏi thay vì chấm đúng sai.`;

function sanitizeHistory(history: unknown): TutorTurn[] {
  if (!Array.isArray(history)) return [];
  const out: TutorTurn[] = [];
  for (const item of history) {
    if (!item || typeof item !== "object") continue;
    const it = item as Record<string, unknown>;
    const role = it.role === "learner" || it.role === "tutor" ? it.role : null;
    const content = typeof it.content === "string" ? it.content.trim() : null;
    if (role && content && content.length > 0 && content.length <= 2000) {
      out.push({ role, content: content.slice(0, 2000) });
    }
  }
  // Giữ tối đa 12 lượt gần nhất để kiểm soát độ dài ngữ cảnh.
  return out.slice(-12);
}

export async function POST(req: NextRequest) {
  let body: TutorRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Yêu cầu không hợp lệ." }, { status: 400 });
  }

  const lessonId = typeof body.lessonId === "string" ? body.lessonId.trim().slice(0, 64) : "";
  const studentInput = typeof body.studentInput === "string" ? body.studentInput.trim().slice(0, 2000) : "";
  const phase = typeof body.phase === "string" ? body.phase.trim().slice(0, 32) : "";

  if (!lessonId || !studentInput) {
    return NextResponse.json(
      { error: "Thiếu lessonId hoặc nội dung câu hỏi của bạn." },
      { status: 400 }
    );
  }

  const history = sanitizeHistory(body.history);

  try {
    const zai = await ZAI.create();
    const messages = [
      { role: "assistant" as const, content: SYSTEM_PROMPT },
      ...history.map((turn) => ({
        role: (turn.role === "tutor" ? "assistant" : "user") as "assistant" | "user",
        content: turn.content,
      })),
      {
        role: "user" as const,
        content: `[Bài học: ${lessonId} — Động học thuận tay robot 2 khớp (2R FK). Pha hiện tại: ${phase || "không rõ"}]\n\nSinh viên nói: ${studentInput}`,
      },
    ];

    const completion = await zai.chat.completions.create({
      messages,
      thinking: { type: "disabled" },
    });

    const reply = completion.choices[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json(
        { error: "Trợ giảng chưa trả lời được — bạn thử gửi lại câu hỏi nhé." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply: reply.slice(0, 4000) });
  } catch (error) {
    console.error("[api/tutor] POST failed:", error);
    return NextResponse.json(
      { error: "Trợ giảng đang bận — vui lòng thử lại sau ít phút." },
      { status: 502 }
    );
  }
}
