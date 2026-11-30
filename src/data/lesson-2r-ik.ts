// Bài học khám phá 9 pha (discovery-9) "Động học ngược tay robot 2 khớp
// (2R IK)" — bài thứ hai của chuỗi tay robot 2 khớp, nối tiếp bài 2R FK
// (lesson-2r-fk.ts) đúng theo câu teaser cuối bài.
//
// Nguồn số liệu: engine src/lib/sim/ik2r.ts đã nghiệm thu (test-ik2r.ts
// 13/13 PASS, sai số < 1e-9) — mọi nghiệm tại (1, 1), (0, 1.5), biên (2, 0)
// và ca ngoài vùng với tới (2.2, 0) lấy nguyên từ kết quả engine; câu chữ
// tiếng Việt viết cho người mới bắt đầu học robotics.
//
// Gắn vào module "tay-robot-va-dong-hoc" (module 9), ngay sau lesson2RFK.
// Widget "arm2r-ik": điểm đích kéo được, tay tự tìm tư thế (params L1, L2,
// tx, ty theo mét).

import type { LessonData } from "@/lib/types";

export const lesson2RIK: LessonData = {
  id: "l-2r-ik",
  title: "Động học ngược tay robot 2 khớp (2R IK)",
  minutes: 25,
  template: "discovery-9",
  blocks: [
    // ---------- Pha 1: Thử thách kỹ thuật ----------
    {
      type: "heading",
      text: "1. Thử thách kỹ thuật: biết đích, tìm góc",
    },
    {
      type: "paragraph",
      text: "Bài động học thuận khép lại bằng đúng một câu để dành: đã biết điểm đích, làm sao tìm ra góc khớp? Hôm nay lật câu hỏi ấy lên bàn. Hãy tưởng cảnh ở xưởng đóng gói: camera nhìn xuống băng chuyền, thấy hộp hàng nằm tại tọa độ (x, y) trên mặt bàn và gửi đúng cặp số ấy cho bộ điều khiển. Phần việc còn lại của robot: quay khớp vai góc bao nhiêu, gập khớp khuỷu bao nhiêu để kẹp hàng đúng chỗ? Điểm thì camera đã chỉ rõ - góc thì robot phải tự tìm lấy.",
    },
    {
      type: "paragraph",
      text: "Chiều hỏi này ngược lại bài trước: FK đi từ góc tới điểm, giờ ta đi từ điểm ngược về góc. Nó có tên chính thức: động học ngược (inverse kinematics, viết tắt IK). Nghe ghê gớm nhưng bạn đã nắm sẵn một nửa hành trình - FK và IK là hai chiều đọc của cùng một phương trình, chỉ lật câu hỏi lại mà thôi.",
    },

    // ---------- Pha 2: Quan sát ----------
    {
      type: "heading",
      text: "2. Quan sát: kéo điểm đích, tay tự tìm tư thế",
    },
    {
      type: "paragraph",
      text: "Widget dưới đây làm đúng việc của bộ điều khiển thật nhưng đảo chiều so với bài FK: thay vì kéo góc, bạn kéo thẳng điểm đích. Chấm đích đi tới đâu, tay robot 2 khớp lập tức tìm tư thế đưa đầu tay chạm đúng điểm đó. Vùng với tới vẫn là miền quen thuộc từ bài trước - với L1 = L2 = 1 m, tay với tối đa 2 m tính từ vai (nếu L1 khác L2, miền khuyết lỗ giữa thành vành khuyên). Kéo đích loanh quanh và để ý một điều đáng ngờ: cùng một điểm đích, tay lại có tới hai tư thế khác nhau cùng chạm trúng nó.",
    },
    {
      type: "experiment",
      id: "exp-observe",
      widget: "arm2r-ik",
      params: { L1: 1, L2: 1, tx: 1, ty: 1 },
      tasks: [
        "Kéo chấm đích đi chậm một vòng trong vùng với tới và nhìn theo cánh tay: khuỷu gập về phía nào so với đường nối vai tới đích, và bên đó có đổi theo chỗ không?",
        "Kéo đích ra sát mép ngoài vùng với tới (xa vai gần 2 m): tay duỗi thẳng cộm ra sao? Kéo lùi hẳn vào giữa vùng rồi đếm: có mấy tư thế cùng chạm đúng một điểm?",
      ],
    },

    // ---------- Pha 3: Dự đoán ----------
    {
      type: "heading",
      text: "3. Dự đoán: chốt lựa chọn trước khi xem kết quả",
    },
    {
      type: "paragraph",
      text: "Xin dừng tay kéo một lát. Ba câu trắc nghiệm dưới đây hỏi thẳng những điều bạn vừa mắt thấy - mỗi lựa chọn có phản hồi giải thích riêng hiện ra sau khi bạn đã chốt. Dự đoán sai không phải chuyện mất mặt: lỗ hổng hiểu biết lộ ra sớm mới kịp vá, trước khi công thức phủ lên cho mất dấu vết.",
    },
    {
      type: "predict",
      id: "pred-1",
      prompt: "Một điểm nằm gọn giữa vùng với tới (không sát biên nào, cách vai vừa đủ d): có mấy tư thế tay khác nhau cùng đưa đầu tay tới đúng điểm ấy?",
      options: [
        {
          text: "Một tư thế duy nhất - tính góc cho robot là phép tính, mà phép tính một vào phải một ra.",
          verdict: "plausible",
          feedback: "Lối nghĩ rất 'kỹ sư tính toán', nhưng bài này là hình học chứ không phải số học một chiều. Hai đoạn cứng cùng chạm một đích vẫn gập được về hai vế của đường vai tới đích - chính hai tư thế song song bạn thấy khi kéo widget hồi nãy.",
        },
        {
          text: "Hai tư thế: khuỷu gập về một bên hoặc về bên kia của đường nối vai tới đích.",
          verdict: "correct",
          feedback: "Chính xác! Đây là chữ ký của bài IK 2 khớp: hai tam giác chung cạnh vai - đích nhưng nằm hai vế trái chiều nhau. Cả hai đều đúng tuyệt đối - robot thật ngoài xưởng cũng nhận chặt hai tư thế ấy và phải tự chọn một.",
        },
        {
          text: "Vô số tư thế - tay robot co duỗi linh hoạt nên tới một điểm bằng cả trăm cách.",
          verdict: "wrong",
          feedback: "Không đâu: tay 2 khớp chỉ có đúng 2 con số góc để chỉnh, độ dài hai đoạn lại bị khóa cứng. Ràng buộc 'đầu tay trúng đích' kẹp hình học vào số ít tư thế đếm được trên đầu ngón tay, chứ không thể vô số.",
        },
      ],
      reveal: "Điểm trong vùng với tới có đúng 2 tư thế - hai tam giác trái chiều nhau qua cạnh vai -> đích. Con số 2 này sẽ được công thức ở pha sau giải thích tận gốc.",
    },
    {
      type: "predict",
      id: "pred-2",
      prompt: "Điểm đích nằm ngoài vành ngoài, cách vai hơn L1 + L2 (d > 2 m khi L1 = L2 = 1 m). Bài IK khi đó ra kết quả gì?",
      options: [
        {
          text: "Robot chỉ cần vươn hết cỡ thêm chút nữa là với tới.",
          verdict: "wrong",
          feedback: "Cánh tay robot không duỗi dài thêm được như tay người đang vươn: L1, L2 là đoạn cứng. 'Hết cỡ' nghĩa là hai đoạn đã thẳng hàng - 2 m là trần với tới tuyệt đối, không còn chút dư địa nào để nới thêm.",
        },
        {
          text: "Không tồn tại bộ góc nào - và công thức tự báo ngay điều đó.",
          verdict: "correct",
          feedback: "Đúng rồi! Nhét điểm này vào công thức, cos(q2) = (d² − L1² − L2²)/(2·L1·L2) vượt quá 1 - arccos từ chối đối số ngoài [−1, 1]. Phép tính tự khai ra vô nghiệm, chẳng cần ai đoán mò.",
        },
        {
          text: "Vẫn có nghiệm, chỉ là góc khớp quá lớn, vượt giới hạn cơ khí của khớp.",
          verdict: "plausible",
          feedback: "Hiện tượng này có thật ở robot công nghiệp: có điểm với tới được về hình học nhưng khớp máy không quay đủ góc tới nơi. Song ở đây khác hẳn - điểm nằm ngoài vùng với tới về hình học, không bộ góc nào của mô hình chạm nổi, chưa cần bàn chuyện khớp có quay nổi hay không.",
        },
      ],
      reveal: "Ngoài vành ngoài là 0 nghiệm - và công thức tự báo, vì cos(q2) rời khỏi đoạn [−1, 1] mà arccos chấp nhận. Robot không 'chưa cố đủ': nó không thể tới được về mặt hình học.",
    },
    {
      type: "predict",
      id: "pred-3",
      prompt: "Người ta bảo IK 'khó hơn' FK, dù hai bài là thuận ngược của nhau trong cùng một phương trình. Khó chỗ nào?",
      options: [
        {
          text: "Vì công thức IK phải dùng nhiều hàm hơn - acos, atan2 thay vì chỉ cos, sin.",
          verdict: "plausible",
          feedback: "Đếm hàm không đo được độ khó: đằng nào cũng chỉ vài dòng tính. Sức nặng của IK nằm ở số nghiệm và chuyện lựa chọn, không nằm ở tên hàm.",
        },
        {
          text: "Hai bài cùng độ khó, vì đọc cùng một phương trình theo hai chiều thì tốn công như nhau.",
          verdict: "wrong",
          feedback: "Cùng một phương trình thật, nhưng chiều đọc quyết định tính chất: đi xuôi từ góc ra điểm luôn cho một kết quả; đi ngược từ điểm về góc có thể ra không kết quả nào, một kết quả hoặc hai kết quả.",
        },
        {
          text: "FK luôn có đúng 1 nghiệm cho một bộ góc, còn IK có thể ra 0, 1 hoặc 2 nghiệm - robot buộc phải CHỌN tư thế nào hợp lí.",
          verdict: "correct",
          feedback: "Đúng! FK như máy bán hàng tự động: bỏ góc vào, nhận điểm ra, một vào một ra. IK như đầu bếp được gọi món: có lúc không làm nổi (0 nghiệm), có lúc chỉ một cách nấu, có lúc hai cách và phải chọn cách nào khôn hơn - phần chọn ấy là bài toán riêng của kỹ sư.",
        },
      ],
      reveal: "FK cho đúng 1 nghiệm; IK cho 0, 1 hoặc 2 nghiệm kèm bài toán chọn tư thế - đó mới là chỗ 'khó', chứ không phải số hàm trong công thức.",
    },

    // ---------- Pha 4: Khám phá ----------
    {
      type: "heading",
      text: "4. Khám phá: tam giác vai - khuỷu - đích",
    },
    {
      type: "paragraph",
      text: "Tự tìm manh mối trước khi mở công thức. Nối ba điểm: vai, khuỷu, đích - ra một tam giác. Hai cạnh có sẵn ngay: vai tới khuỷu dài L1, khuỷu tới đích dài L2 (đầu tay bắt buộc nằm đúng ở đích). Cạnh thứ ba vai tới đích dài d - và d tính được ngay từ tọa độ đích: d² = x² + y², đúng bài Pythagoras cấp phổ thông.",
    },
    {
      type: "paragraph",
      text: "Tam giác biết đủ ba cạnh thì mọi góc bị khóa cứng - đúng dạng bài hình học ta từng giải ở phổ thông. Áp định lí cosine cho tam giác vai - khuỷu - đích theo góc khớp ở khuỷu, thu được cos(q2) = (d² − L1² − L2²)/(2·L1·L2): tay duỗi thẳng (q2 gần 0) thì d tiến sát L1 + L2; gập q2 càng lớn thì đích kéo lại gần vai. Đã có góc khuỷu, góc vai chỉ còn việc bù trừ: mũi la bàn từ vai tới đích là atan2(y, x), trừ đi góc phụ giữa hướng vai -> đích và hướng vai -> khuỷu là ra q1.",
    },
    {
      type: "paragraph",
      text: "Một chi tiết phải soi cho kỹ: arccos chỉ trả góc trong [0, π] - luôn không âm. Nhưng cùng bộ ba cạnh L1, L2, d, tam giác gập khuỷu lên hay khuỷu xuống đều đóng được: q2 và −q2 cho hai tam giác nằm hai vế trái chiều nhau qua cạnh vai -> đích. Nguồn gốc của 'hai tư thế' ở pha Quan sát chính là đây: hai nghiệm đối dấu - hai tấm ảnh soi gương.",
    },
    {
      type: "tip",
      text: "Mẹo nối bài: FK và IK là hai chiều của cùng một phương trình - một thuận, một ngược. Cách tự kiểm của kỹ sư: giải IK ra bộ góc, nhét bộ góc đó vào công thức FK của bài trước; đầu tay quay về đúng đích thì vòng tính khép tròn (roundtrip), tin được.",
    },

    // ---------- Pha 5: Chính thức hóa ----------
    {
      type: "heading",
      text: "5. Chính thức hóa: bộ công thức động học ngược",
    },
    {
      type: "paragraph",
      text: "Đặt tên đại lượng y như bài FK: L1, L2 là độ dài hai đoạn (mét); điểm đích (x, y) đo so với khớp vai; d là khoảng cách từ vai tới đích. Gom các manh mối pha Khám phá lại thành bốn dòng gọn:",
    },
    {
      type: "example",
      title: "Công thức IK 2 khớp (giải tích)",
      text: "d² = x² + y²\nc2 = (d² − L1² − L2²) / (2·L1·L2)\nq2 = ±arccos(c2)\nq1 = atan2(y, x) − atan2(L2·sin(q2), L1 + L2·cos(q2))\n\nÝ nghĩa từng dòng:\n- d² = x² + y²: bình phương khoảng cách vai -> đích, tính từ tọa độ đích (Pythagoras).\n- c2 = (d² − L1² − L2²)/(2·L1·L2): định lí cosine cho tam giác vai - khuỷu - đích, trả cos của góc khớp khuỷu.\n- q2 = ±arccos(c2): góc khuỷu theo hai nhánh đối dấu - gập lên hoặc gập xuống; arccos chỉ nhận đối số trong [−1, 1].\n- q1 = atan2(y, x) − atan2(L2·sin(q2), L1 + L2·cos(q2)): hướng vai -> đích (atan2 thứ nhất) bù trừ góc phụ giữa hướng vai -> đích và hướng vai -> khuỷu (atan2 thứ hai).\n- Điều kiện tồn tại nghiệm: |L1 − L2| ≤ d ≤ L1 + L2 - rời khỏi khoảng này thì c2 ra khỏi [−1, 1] và arccos không còn góc nào để trả.\n- Quy ước: góc đo bằng radian (π/2 rad = 90 độ), quay ngược chiều kim đồng hồ là dương, gốc tọa độ tại khớp vai, trục x sang phải, trục y lên trên.",
    },
    {
      type: "paragraph",
      text: "Đọc bốn dòng như một công thức nấu ăn: dòng một đo đích cách vai bao xa; dòng hai nhờ định lí cosine tính 'phải gập khuỷu bao nhiêu mới chạm trúng'; dòng ba mở gập thành hai nhánh lên - xuống; dòng bốn chỉnh vai - chỉ la bàn tới đích rồi lệch đi đúng góc phụ của tam giác. Nếu đích rơi đúng biên ngoài (d = L1 + L2) thì c2 = 1, hai nhánh arccos(1) = 0 trùng nhau thành một - tay duỗi thẳng, chỉ còn một nghiệm duy nhất.",
    },
    {
      type: "paragraph",
      text: "Hai nghiệm có tên sách vở để gọi cho tiện: khi robot với về phía trước - trên, nghiệm có khuỷu chồm lên gọi là 'khuỷu lên' (elbow-up), nghiệm khuỷu chúi xuống gọi là 'khuỷu xuống' (elbow-down). Robot công nghiệp thường khoá sẵn một nhánh ngay từ lúc lập trình, khỏi phải phân vân mỗi lần tới điểm.",
    },

    // ---------- Pha 6: Thí nghiệm ----------
    {
      type: "heading",
      text: "6. Thí nghiệm: đặt đích và soi hai nghiệm",
    },
    {
      type: "paragraph",
      text: "Giờ đến tay bạn: widget cho kéo điểm đích thoải mái trong vùng vẽ và tính lại tư thế tức thì, kèm bảng biến trung gian luôn hiển thị d, cos(q2) và từng bộ góc tìm được; mỗi nghiệm đều có nút 'kiểm chứng' nhét bộ góc đó vào công thức FK của bài trước để đối chiếu. Ba nhiệm vụ dưới đây - nhiệm vụ nào cũng phải đoán trước rồi mới kéo, đoán sai cũng là dữ liệu quý.",
    },
    {
      type: "experiment",
      id: "exp-main",
      widget: "arm2r-ik",
      params: { L1: 1, L2: 1, tx: 0, ty: 1.5 },
      tasks: [
        "Nhiệm vụ 1 - Gặp lại bạn cũ: đoán trước xem bảng trung gian sẽ đọc gì, rồi đặt đích về (1, 1). Kết quả: d = √2 ≈ 1.414 m, cos(q2) = 0 nên q2 = ±π/2, và bảng nghiệm ra đúng 2 bộ góc từng học ở bài FK: (q1 = 0, q2 = π/2) và (q1 = π/2, q2 = −π/2). Soi xem khuỷu của từng tư thế nằm chỗ nào.",
        "Nhiệm vụ 2 - Ngoài vành: đoán trước phản ứng của widget, rồi kéo đích ra ngoài vùng với tới, ví dụ (2.2, 0). Widget báo 0 nghiệm kèm lý do 'xa hơn L1 + L2'. Tự giải thích lại một câu cho hiểu tận gốc: vì sao không bộ góc nào cứu được điểm này?",
        "Nhiệm vụ 3 - Soi bảng trung gian: đoán trước giá trị, rồi đặt đích về (0, 1.5). Đọc bảng: d = 1.5, cos(q2) = 0.125, hai nghiệm (q1 = 0.8481, q2 = 1.4455) và (q1 = 2.2935, q2 = −1.4455). Bấm 'kiểm chứng' từng nghiệm: FK phải khép về đúng (0, 1.5) với sai số dưới 1e-9.",
      ],
    },

    // ---------- Pha 7: Triển khai ----------
    {
      type: "heading",
      text: "7. Triển khai: biến công thức thành hàm",
    },
    {
      type: "paragraph",
      text: "Robot thật giải IK bằng code, hàng trăm lần mỗi giây khi bám theo băng chuyền. Hàm ik2R dưới đây rút gọn đúng bốn dòng công thức, soạn sẵn khung và chỉ còn 2 chỗ trống. Lưu ý trước: hàm này trả một trong hai nghiệm (nhánh q2 dương) - nhánh còn lại lấy bằng cách đổi dấu q2 rồi tính lại q1. Điền đúng chỗ trống, hình vẽ chạy theo.",
    },
    {
      type: "code",
      id: "code-ik2r",
      language: "ts",
      template: "function ik2R(L1, L2, x, y) {\n  const d2 = x * x + y * y;\n  // Định lí cosine: góc khuỷu đối diện cạnh vai -> đích\n  const c2 = (d2 - L1 * L1 - L2 * L2) / (2 * L1 * L2);\n  const q2 = Math.acos(____);\n  const theta = Math.atan2(y, x);\n  // Góc vai = hướng tới đích trừ góc phụ của tam giác\n  const q1 = theta - Math.atan2(L2 * Math.sin(q2), L1 + L2 * ____);\n  return { q1, q2 };\n}",
      blanks: [
        {
          answer: "c2",
          hint: "acos nhận vào COS của góc chứ không nhận góc - và biến chứa đúng thứ ấy đã được tính ngay dòng phía trên.",
        },
        {
          answer: "Math.cos(q2)",
          hint: "Đoạn cos cần góc còn dở dang: nghiêng theo đúng góc khuỷu vừa tìm được - lấy cos của nó.",
        },
      ],
      explanation: "acos chính là 'trọng tài' tồn tại nghiệm: nó chỉ chấp nhận đối số trong [−1, 1], và cos(q2) ở đúng đoạn ấy khi d nằm trong [|L1 − L2|, L1 + L2]. Nhét điểm ngoài vùng với tới vào, c2 vọt khỏi đoạn cho phép - phép tính tự báo vô nghiệm ngay trong chính nó. Chú ý hàm này chỉ trả 1 trong 2 nghiệm (nhánh q2 dương); nhánh còn lại lấy bằng đổi dấu q2 rồi tính lại q1 - đúng cách engine thật của RoboLab vận hành, kèm gộp hai nhánh trùng nhau ngay biên.",
    },

    // ---------- Pha 8: Kiểm chứng ----------
    {
      type: "heading",
      text: "8. Kiểm chứng: bảng đối chiếu ngược chiều",
    },
    {
      type: "paragraph",
      text: "Giữ nguyên thói quen của kỹ sư từ bài FK: không tin con số nào cho tới khi hai đường độc lập cùng chỉ về nó. Bảng dưới đây đóng vai ngược bảng pha 8 bài FK - hôm trước vào góc ra vị trí, hôm nay vào vị trí ra góc: cột 'Tính tay' là bộ góc mà công thức IK tự giải ra, cột 'Widget (kiểm chứng FK)' là nơi đầu tay dừng khi nhét bộ góc đó vào công thức thuận (L1 = L2 = 1 m). Dữ liệu giữ nguyên của ngày trước, chiều hỏi đảo lại - dòng 1 chính là bạn cũ 'khuỷu gập vuông góc' của bảng FK.",
    },
    {
      type: "validate",
      id: "val-ik",
      caption: "Đối chiếu bộ góc IK tính tay (giải tích) và kết quả kiểm chứng FK qua widget tại 3 điểm chuẩn, L1 = L2 = 1 m",
      rows: [
        {
          label: "Đích (1, 1): 2 nghiệm",
          analytical: "(0, π/2) và (π/2, −π/2)",
          simulated: "FK cả hai về (1.000, 1.000)",
        },
        {
          label: "Đích (0, 1.5): 2 nghiệm",
          analytical: "(0.848, 1.445) và (2.294, −1.445)",
          simulated: "FK cả hai về (0.000, 1.500)",
        },
        {
          label: "Đích biên (2, 0): 1 nghiệm",
          analytical: "(0, 0) - hai nhánh trùng nhau",
          simulated: "FK về (2.000, 0.000)",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Dòng biên đáng nhấn một nhịp: đích (2, 0) nằm đúng trên vành ngoài, c2 = 1 nên arccos(1) = 0 - hai nhánh ± co lại thành một tư thế duỗi thẳng duy nhất (q1 = 0, q2 = 0), đếm nghiệm chỉ còn 1. Mọi dòng khác khớp trong sai số dưới 1e-9: chiều hỏi có đảo, phép kiểm chứng vẫn một - dữ liệu phải khép vòng về đúng đích.",
    },

    // ---------- Pha 9: Suy ngẫm ----------
    {
      type: "heading",
      text: "9. Suy ngẫm: hai nghiệm, một lựa chọn",
    },
    {
      type: "paragraph",
      text: "Trước khi khép bài, dừng lại viết trả lời ba câu mở bằng lời của bạn. Viết xong mới lật phần gợi ý để đối chiếu - phần suy nghĩ của mình mới là chính, gợi ý chỉ để soi những chỗ chốt chưa tỏ.",
    },
    {
      type: "reflect",
      id: "reflect-ik",
      prompts: [
        "Hai nghiệm của IK luôn soi gương nhau qua đường vai -> đích. Theo bạn, vì sao sự đối xứng này là tất yếu của hình học tam giác chứ không phải trùng hợp may mắn?",
        "Robot thật ngoài xưởng cũng nhận được 2 nghiệm như bạn vừa thấy. Bộ điều khiển nên chọn nghiệm nào, và cần xét những gì trước khi chọn?",
        "Nếu hệ thống giao cho robot một điểm nằm ngoài vùng với tới, một kỹ sư xử lí ra sao trước khi trách cái máy?",
      ],
      exemplar: "Gợi ý đối chiếu: (1) Bộ ba cạnh L1, L2, d chỉ dựng được hai tam giác - nằm hai vế trái chiều nhau của cạnh vai -> đích; q2 đổi dấu chính là lật sang vế kia, nên hai nghiệm buộc phải là ảnh soi gương của nhau. (2) Chọn nghiệm gần tư thế hiện tại để đường đi ngắn và nhanh, tránh khuỷu quật vào thân máy hay dây chuyền, và tôn trọng giới hạn khớp - thực dụng thì khoá sẵn một nhánh 'khuỷu lên' hoặc 'khuỷu xuống' từ lúc lập trình. (3) Kiểm tra lại vùng với tới (workspace) trước tiên, rồi dời điểm gắp lại gần hơn hoặc dời robot lại gần điểm, hoặc nâng tay thêm bậc tự do - vá ở khâu thiết kế, đừng đổ cho cái máy đang chạy đúng công thức.",
    },

    // ---------- Kết ----------
    {
      type: "paragraph",
      text: "Chúc mừng bạn đi hết nửa còn lại của hành trình động học! Robot giờ biết mình đang ở đâu (FK), biết phải quay góc bao nhiêu để tới đích (IK) - nhưng chưa biết tới NHANH-CHẬM thế nào cho êm: đích thì chạm được, tay mà giật cục thì cốc cà phê robot pha giơ lên cũng sánh ra ngoài. Vì sao robot di chuyển êm như tay người? Bài sau gỡ đúng nút ấy: quỹ đạo khớp đa thức (polynomial joint trajectory) - lên lịch cho từng góc chạy theo thời gian, mượt từ lúc khởi hành tới lúc dừng hẳn.",
    },
  ],
};
