// Bài học khám phá 9 pha (discovery-9) "Quỹ đạo khớp mượt với đa thức bậc 3" —
// bài thứ ba trong chùm FK -> IK -> quỹ đạo khớp (Sprint 3 của RoboLab),
// mở đầu nối mạch teaser cuối bài IK: "tới nhanh-chậm thế nào cho êm".
//
// Toàn bộ công thức, hệ số và con số đối chiếu lấy từ engine đã nghiệm thu
// src/lib/sim/trajectory.ts (12/12 test PASS):
//   q(t) = q0 + Δ·(3t²/T² − 2t³/T³),  a0 = q0, a1 = 0, a2 = 3Δ/T², a3 = −2Δ/T³.

import type { LessonData } from "@/lib/types";

export const lessonTrajJoint: LessonData = {
  id: "l-traj-khop",
  title: "Quỹ đạo khớp mượt với đa thức bậc 3",
  minutes: 25,
  template: "discovery-9",
  blocks: [
    // ---------- Pha 1: Thử thách kỹ thuật ----------
    {
      type: "heading",
      text: "1. Thử thách kỹ thuật: robot pha cà phê và cú hắt quán tính",
    },
    {
      type: "paragraph",
      text: "Bài động học ngược vừa rồi gỡ được nút thắt lớn nhất: nhìn điểm đích, tìm ra bộ góc cho đầu tay chạm tới. Nhưng khoan - biết góc rồi mới xong một nửa việc. Bài IK khép lại bằng câu bỏ lửng: tới nhanh-chậm thế nào cho êm? Giờ ta trả lời câu đó. Hãy tưởng tượng robot phụ bếp nhấc ly cà phê đặt lên khay: khớp tay phải quay từ góc này sang góc kia. Nếu khớp chạy kiểu công tắc đèn - đứng im rồi trong tích tắc vọt lên tốc tối đa - quán tính sẽ hất cà phê sánh cả ly lên vách tường; cùng lối ấy mà gắp trứng mỏng thì trứng rớt vỡ trước khi khay kịp đón.",
    },
    {
      type: "paragraph",
      text: "Nên khớp phải làm một lúc ba việc: tới đúng góc, tới đúng lúc (đúng T giây, không sớm giây nào, không muộn giây nào), và đi cho êm. Hai bài trước lo chuyện 'tới đâu': động học thuận cho biết đầu tay đang ở đâu, động học ngược tìm góc để tới đó. Bài này gánh phần còn lại: tới nhanh bao nhiêu và mượt ra sao. Câu trả lời có tên gọi chính thức: quỹ đạo khớp (joint trajectory) - hàm q(t) cho biết góc khớp tại từng khoảnh khắc trên đường đi.",
    },

    // ---------- Pha 2: Quan sát ----------
    {
      type: "heading",
      text: "2. Quan sát: một khớp quay trên bàn thí nghiệm",
    },
    {
      type: "paragraph",
      text: "Widget bên dưới là bàn đo của đúng một khớp quay. Ba thanh trượt: góc xuất phát q0, góc đích q1 (đều tính bằng radian) và thời lượng T (giây). Ba đồ thị xếp tầng cho vị trí q(t), vận tốc v(t), gia tốc a(t). Bấm nút Phát: kim thời gian quét qua ba đồ thị, còn kim góc trên mặt đồng hồ quay đúng theo q(t) - nhích chậm rãi lúc khởi đầu, vút nhanh ở giữa chặng, rồi mượt vào đích. Một chi tiết đã được vẽ sẵn để bạn soi: đường vận tốc chạm đúng mức 0 ở cả điểm đầu lẫn điểm cuối.",
    },
    {
      type: "experiment",
      id: "exp-observe",
      widget: "joint-trajectory",
      params: { q0: 0, q1: 1.5707963267948966, T: 2 },
      tasks: [
        "Giữ nguyên q0 = 0 và q1 = π/2 rad, kéo T từ 2 giây xuống sát mốc 0.5 giây rồi bấm Phát: ba đồ thị nhọn dần lên như thế nào, và kim góc ở giữa chặng có vọt nhanh rõ rệt không?",
        "Đặt lại T = 2 giây và nhìn kỹ đồ thị gia tốc a(t): nó cắt trục đúng giữa chừng - nửa trước dương (khớp đang tăng tốc), nửa sau âm (đang phanh). Nếu tay bạn là robot đang bưng ly cà phê, nửa nào dễ làm sánh ra ly?",
      ],
    },

    // ---------- Pha 3: Dự đoán ----------
    {
      type: "heading",
      text: "3. Dự đoán: chốt lựa chọn trước khi công thức lộ diện",
    },
    {
      type: "paragraph",
      text: "Ba câu trắc nghiệm dưới đây để bạn chạm trước vào những tính chất cốt lõi của quỹ đạo. Mỗi lựa chọn có phản hồi giải thích riêng, hiện ra chỉ sau khi bạn đã chốt; chọn sai chẳng tốn gì ngoài chút tự ái, mà lại trúng đích chỗ não bạn đang hiểu lệch. Cam kết trước, đáp án sau - luật chơi của pha này.",
    },
    {
      type: "predict",
      id: "pred-1",
      prompt: "Ngay khoảnh khắc khởi động (t = 0) và ngay khoảnh khắc về tới đích (t = T): vận tốc của khớp bằng bao nhiêu?",
      options: [
        {
          text: "Bằng 0 ở cả hai thời điểm: đứng hẳn rồi mới đi, đi xong mới đứng hẳn.",
          verdict: "correct",
          feedback: "Chính xác! Đó là hai điều kiện biên 'khởi động êm - dừng êm'. Muốn không đổ cà phê thì con robot phải rời vị trí cũ từ trạng thái đứng yên, và về tới đích cũng đã nhả hết đà: v(T) = 0 ngay tại giây chạm đích, không dư lại một chút xíu nào.",
        },
        {
          text: "Bằng 0 lúc xuất phát, nhưng lớn lúc về đích vì con robot mang theo đà từ đường chạy.",
          verdict: "plausible",
          feedback: "Nghe rất đời thường - vật nào chạy về đích chẳng còn tốc độ. Nhưng tới đích mà còn đà thì khớp sẽ vọt quá góc đích rồi giật lùi trở lại: đó chính là cú rung hất tung cà phê. Quỹ đạo êm đặt vận tốc về 0 đúng lúc chạm đích, như tàu điện vào ga - giảm sẵn tốc từ trước.",
        },
        {
          text: "Bằng Δ/T ở cả hai đầu, như khi đi đường thẳng với tốc độ không đổi.",
          verdict: "wrong",
          feedback: "Không rồi: đường thẳng q0 + Δ·t/T giữ vận tốc ở mức Δ/T suốt chặng - khởi động là nhảy thẳng lên mức ấy tức thì, và đâm vào đích vẫn đang chạy hết tốc. Pha Khám phá sẽ chỉ cho bạn thấy chính mức Δ/T hai đầu ấy là nguồn của mọi cú giật.",
        },
      ],
      reveal: "Vận tốc hai đầu bằng 0: v(0) = v(T) = 0. Đây là hai trong bốn điều kiện biên sẽ định hình toàn bộ quỹ đạo.",
    },
    {
      type: "predict",
      id: "pred-2",
      prompt: "Giữ nguyên quãng đường góc Δ (vẫn đi từ q0 tới q1) nhưng kéo T từ 2 giây lên 4 giây - cho robot chặng đường chậm gấp đôi. Đỉnh vận tốc thay đổi thế nào?",
      options: [
        {
          text: "Giảm đúng một nửa, ví dụ từ 0.75 xuống 0.375 rad/s.",
          verdict: "correct",
          feedback: "Đúng! Công thức đỉnh là vmax = 1.5·Δ/T: T gấp đôi thì đỉnh chia đôi. Cùng một quãng đường mà dư thời gian gấp đôi thì mỗi khoảnh khắc chỉ cần gánh ít tốc hơn - chạy chậm lại chính là chạy êm đi, mẹo mà dân thiết kế nào cũng phải thuộc.",
        },
        {
          text: "Không đổi: quãng đường vẫn như cũ thì tốc độ cũng phải y như cũ.",
          verdict: "plausible",
          feedback: "Nghe thuyết phục vì gắn tốc độ với quãng đường - nhưng tốc độ là quãng đường chia thời gian, thời gian vừa dài thêm gấp đôi thì các mức tốc đều phải hạ. Đỉnh cũng thế: từ 0.75 xuống 0.375 rad/s, không đứng yên được.",
        },
        {
          text: "Tăng gấp đôi: thời gian dài hơn thì có dư địa lấy đà nhiều hơn.",
          verdict: "wrong",
          feedback: "Ngược hoàn toàn: thời gian thừa ra là để đi chậm lại chứ không phải để chạy nhanh hơn. Muốn nhanh hơn phải rút ngắn T - khi đó vmax = 1.5·Δ/T tăng lên, kéo theo gia tốc hai đầu ±6·Δ/T² cũng tăng. Vặn nhanh và đi êm là hai chiều ngược nhau - không có bữa trưa nào miễn phí.",
        },
      ],
      reveal: "vmax = 1.5·Δ/T, đạt đúng giữa t = T/2. T gấp đôi thì đỉnh giảm đúng nửa: 0.75 -> 0.375 rad/s - đồ thị vận tốc dẹt xuống, quỹ đạo êm dịu hẳn.",
    },
    {
      type: "predict",
      id: "pred-3",
      prompt: "Tại đúng giữa thời gian, t = T/2, khớp đang đứng ở góc nào?",
      options: [
        {
          text: "Đúng nửa đường: (q0 + q1)/2 - đi được nửa quãng đúng nửa thời gian.",
          verdict: "correct",
          feedback: "Chuẩn! Quỹ đạo bậc 3 đối xứng đẹp như ảnh gương quanh điểm giữa: tăng tốc nửa trước phản chiếu phanh nửa sau, cộng lại cân ra đúng nửa. Kiểm chứng nhanh với bài chuẩn Δ = 1, T = 2: q(1) = 0.5 rad.",
        },
        {
          text: "Đã đi quá nửa đường: lúc đầu tăng tốc mạnh nên ăn tiên.",
          verdict: "plausible",
          feedback: "Trông có lý nếu tưởng quỹ đạo dồn về đầu. Nhưng tăng tốc và phanh chia đều vai: phần nửa trước đi nhanh hơn vận tốc trung bình, nửa sau đi chậm hơn đúng bấy nhiêu. Tính đối xứng nói thẳng: q(t) + q(T−t) = q0 + q1, tức tại giữa chặng, góc đúng nửa tổng hai đầu.",
        },
        {
          text: "Chưa tới nửa đường: phải đạp phanh sớm nên nửa sau đi được ít hơn.",
          verdict: "wrong",
          feedback: "Không đúng - phanh ở đây không phải phanh non: vận tốc chỉ về 0 đúng lúc t = T, giữa chừng vẫn đang chạy. Bậc 3 chia quãng đường cân đối theo thời gian: tính với q0 = 0, q1 = 1, T = 2 thì q(1) = 0.5 rad, đúng nửa chứ không thiếu.",
        },
      ],
      reveal: "q(T/2) = (q0 + q1)/2 - nửa đường đúng nửa thời gian. Quỹ đạo đối xứng quanh giữa: q(t) + q(T−t) = q0 + q1, vận tốc đối xứng chẵn, gia tốc đối xứng lẻ.",
    },

    // ---------- Pha 4: Khám phá ----------
    {
      type: "heading",
      text: "4. Khám phá: con đường thẳng và cú nhảy vận tốc",
    },
    {
      type: "paragraph",
      text: "Kế hoạch ngây thơ nhất cho khớp: đi đường thẳng giữa hai góc, q(t) = q0 + Δ·t/T - mỗi giây tiến đúng một đoạn bằng nhau, đường ngắn nhất có thể có. Nhưng soi vào khoảnh khắc t = 0: ngay giây đầu tiên, vận tốc phải nhảy từ 0 (đứng yên) lên Δ/T (tốc độ hành trình) không qua bậc trung gian nào. Nhảy trong thời gian bằng không là gia tốc vô hạn - tức lực vô hạn giật vào khớp và vào ly cà phê đang cầm trên tay. Đường ngắn nhất lại chính là đường dữ dội nhất.",
    },
    {
      type: "paragraph",
      text: "Vậy muốn êm, phải đòi hỏi khắt khe hơn ở hai đầu quỹ đạo: góc xuất phát đúng (q(0) = q0), góc đích đúng (q(T) = q1), xuất phát từ đứng yên (v(0) = 0), và về đích đã nhả hết đà (v(T) = 0). Đếm lại: bốn điều kiện biên (boundary conditions). Mỗi điều kiện siết một vế của phương trình - vậy cần đúng bốn chữ chưa biết, tức bốn hệ số. Đa thức mang đúng bốn hệ số là đa thức bậc 3: q(t) = a0 + a1·t + a2·t² + a3·t³.",
    },
    {
      type: "tip",
      text: "Mẹo đếm mang theo được cả sự nghiệp: số điều kiện biên = số hệ số cần có = bậc đa thức cộng 1. Bậc 3 gánh vừa đủ bốn điều kiện. Sau này muốn êm đến độ gia tốc cũng bằng 0 ở hai đầu - thêm hai điều kiện - thì quy tắc này tự nhắc bạn: cần lên bậc 5.",
    },

    // ---------- Pha 5: Chính thức hóa ----------
    {
      type: "heading",
      text: "5. Chính thức hóa: quỹ đạo khớp đa thức bậc 3",
    },
    {
      type: "paragraph",
      text: "Thay bốn điều kiện biên vào đa thức và đạo hàm của nó rồi giải hệ - đại số phổ thông cơ mà - thu được bộ hệ số duy nhất, không có bộ thứ hai nào tồn tại. Đóng sổ thành bản chính thức:",
    },
    {
      type: "example",
      title: "Quỹ đạo khớp đa thức bậc 3 (cubic polynomial)",
      text: "q(t) = a0 + a1·t + a2·t² + a3·t³\n\nvới:\n- a0 = q0: xuất phát đúng góc cũ.\n- a1 = 0: vận tốc đầu bằng 0 - khởi động êm.\n- a2 = 3·Δ/T²: phần 'lăn bánh', đẩy quãng đường theo bình phương thời gian.\n- a3 = −2·Δ/T³: phần phanh - số hạng t³ cuối quãng triệt bớt tốc độ.\n\nDạng đóng (closed form) đã thay hệ số, tiện tính tay:\nq(t) = q0 + Δ·(3t²/T² − 2t³/T³)\n\nQuy ước: góc đo bằng radian, T tính bằng giây, Δ = q1 − q0 là quãng đường góc.",
    },
    {
      type: "paragraph",
      text: "Đọc bộ hệ số như đọc bản tính cách: a1 = 0 chính là chữ ký 'khởi động êm' viết bằng toán; dấu âm của a3 là 'phanh dần' - số hạng lập phương lớn dần ở cuối quãng, kéo tốc độ xuống. Vận tốc đạt đỉnh vmax = 1.5·Δ/T đúng giữa chặng (t = T/2); gia tốc hai đầu bằng ±6·Δ/T²: nửa trước dương (đang tăng tốc), nửa sau âm (đang phanh), đúng giữa về 0. Với bài chuẩn 'quay 1 radian trong 2 giây' (Δ = 1, T = 2): a2 = 0.75 và a3 = −0.25 - đúng hai con số widget đang chạy.",
    },

    // ---------- Pha 6: Thí nghiệm ----------
    {
      type: "heading",
      text: "6. Thí nghiệm: ba lượt bấm Phát",
    },
    {
      type: "paragraph",
      text: "Ba nhiệm vụ sau đều theo một nghi thức kỹ sư: đoán trước bằng lời - ghi nhớ con số mình đoán - bấm Phát - đọc kết quả trên đồ thị. Đoán trật không tốn gì ngoài chút ngượng, mà lại là dữ liệu quý để não tự hiệu chỉnh. Widget đặt sẵn bộ khởi đầu q0 = 0, q1 = 1 rad, T = 2 giây; vào việc.",
    },
    {
      type: "experiment",
      id: "exp-main",
      widget: "joint-trajectory",
      params: { q0: 0, q1: 1, T: 2 },
      tasks: [
        "Nhiệm vụ 1 - Đọc đúng giữa: giữ q0 = 0, q1 = 1 rad, T = 2 giây. Đoán trước rồi bấm Phát và dừng mắt ở t = 1 giây: q = 0.5 rad (đúng nửa đường), v = 0.75 rad/s - đúng đỉnh vận tốc, và a = 0. Ba con số này sẽ gặp lại ở bảng pha 8.",
        "Nhiệm vụ 2 - Chạy chậm gấp đôi: giữ nguyên q0 = 0, q1 = 1 rad, kéo T lên 4 giây. Đoán đỉnh v trước khi bấm Phát. Kết quả: đỉnh giảm đúng nửa (0.75 -> 0.375 rad/s), đồ thị vận tốc dẹt xuống. Kết luận để ghi: vmax tỉ lệ nghịch với T.",
        "Nhiệm vụ 3 - Quay ngược chiều: đổi q0 = 1, q1 = 0, giữ T = 2 giây. Đoán trước hình dạng ba đồ thị rồi bấm Phát: đồ thị q lật như ảnh gương, v âm suốt chặng, a đổi dấu. Quỹ đạo lùi theo chiều của Δ: Δ âm thì mọi thứ phản chiếu, công thức giữ nguyên.",
      ],
    },

    // ---------- Pha 7: Triển khai ----------
    {
      type: "heading",
      text: "7. Triển khai: viết bộ hệ số thành code",
    },
    {
      type: "paragraph",
      text: "Robot thật không kẹp theo cái máy tính bỏ túi - nó chạy code mỗi chu kỳ điều khiển. Dưới đây là hàm cubicTraj đúng cái tên engine RoboLab đang dùng, khung soạn sẵn với a0 và a1 đã đặt xong: chỉ còn hai chỗ trống nằm ở dòng tính a2 và a3. Điền đúng thì bộ số hàm trả về chính là bộ số widget đang chạy trên màn hình - code của bạn và kim góc là một.",
    },
    {
      type: "code",
      id: "code-traj",
      language: "ts",
      template: "function cubicTraj(q0, q1, T) {\n  const dq = q1 - q0;\n  // a0 = q0 và a1 = 0 đặt sẵn: đúng vị trí xuất phát, khởi động êm\n  const a2 = ____ * dq / (T * T);\n  const a3 = -2 * dq / (____);\n  return { a0: q0, a1: 0, a2, a3 };\n}",
      blanks: [
        {
          answer: "3",
          hint: "Bốn điều kiện biên cần bốn hệ số nên phải tới bậc 3; hệ số bậc hai gánh ba phần quãng đường chia T bình phương - con số 3 này còn lộ mặt trong dạng đóng 3t²/T².",
        },
        {
          answer: "T * T * T",
          hint: "Bậc 3 chia cho T mũ 3: thấy t³ ở tử số thì mẫu số phải là T³ - cùng bậc với số hạng t³ mà nó nhân lên.",
        },
      ],
      explanation: "Đúng hai hệ số này là đủ vì hệ bốn điều kiện biên có nghiệm duy nhất: thay q(0) = q0, q(T) = q1, v(0) = 0, v(T) = 0 vào đa thức và đạo hàm rồi giải, đại số tự đẩy tới đúng a2 = 3Δ/T² và a3 = −2Δ/T³ - không còn bộ nào khác. Đó chính là quy tắc đếm pha Khám phá vận hành: bốn điều kiện = bốn hệ số = bậc 3, vừa đủ không dư.",
    },

    // ---------- Pha 8: Kiểm chứng ----------
    {
      type: "heading",
      text: "8. Kiểm chứng: tính tay đối chiếu mô phỏng",
    },
    {
      type: "paragraph",
      text: "Giữ nguyên nghi thức từ hai bài trước: một con số chỉ đáng tin khi hai đường độc lập cùng gật đầu. Cột 'tính tay' lấy dạng đóng 3t²/T² − 2t³/T³, thay t trực tiếp, làm tròn ba chữ số thập phân. Cột 'widget' là con số kim thời gian và đồ thị vẽ ra khi chạy. Trở lại widget pha 6, đặt đúng q0 = 0, q1 = 1 rad, T = 2 giây rồi đối chiếu từng dòng.",
    },
    {
      type: "validate",
      id: "val-traj",
      caption: "Đối chiếu tính tay (dạng đóng) và widget tại q0 = 0, q1 = 1 rad, T = 2 s",
      rows: [
        {
          label: "Giữa chặng đầu: t = 0.5 s",
          analytical: "q = 0.156 rad, v = 0.563 rad/s",
          simulated: "q = 0.156, v = 0.563",
        },
        {
          label: "Đúng giữa: t = 1 s",
          analytical: "q = 0.500 rad, v = 0.750 rad/s (đỉnh)",
          simulated: "q = 0.500, v = 0.750",
        },
        {
          label: "Giữa chặng sau: t = 1.5 s",
          analytical: "q = 0.844 rad, v = 0.563 rad/s",
          simulated: "q = 0.844, v = 0.563",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Ba dòng khớp từng con số - và bảng còn lộ một điều đẹp: 0.156 + 0.844 = 1.000, hai nửa quỹ đạo phản chiếu nhau như tấm gương. Điểm tinh tế: tay bạn tính bằng dạng đóng, còn widget chạy bằng bộ hệ số 0.75 và −0.25 - hai cách viết của cùng một đa thức, hai con đường độc lập, một đáp án chung. Đó là đạo lý kiểm chứng từ bài động học thuận áp lại: công thức chỉ đáng tin khi hai nguồn riêng biệt cùng xác nhận.",
    },

    // ---------- Pha 9: Suy ngẫm ----------
    {
      type: "heading",
      text: "9. Suy ngẫm: ba câu tự vấn trước khi khép bài",
    },
    {
      type: "paragraph",
      text: "Cuối bài, dừng lại viết vài dòng bằng lời của mình cho ba câu dưới đây - viết xong mới mở phần trả lời mẫu để tự đối chiếu. Tự đọc trước câu trả lời mẫu là tự làm mất phần ngon nhất của việc này.",
    },
    {
      type: "reflect",
      id: "reflect-traj",
      prompts: [
        "Bài này chấp nhận cho gia tốc nhảy có hạn - từ 0 lên 1.5 rad/s² ngay lúc khởi động - nhưng nhất quyết không chấp nhận vận tốc nhảy từ 0 lên Δ/T. Vì sao khác biệt ấy đáng kể? Hãy lý luận bằng lực quán tính và ly cà phê trên tay robot.",
        "Muốn êm hơn nữa - êm đến độ gia tốc cũng bằng 0 ở cả hai đầu - thì cần bổ sung điều kiện gì và đa thức phải lên tới bậc bao nhiêu?",
        "Tay robot 2 khớp: khớp vai và khớp khuỷu cùng lúc mỗi khớp chạy một quỹ đạo bậc 3 riêng. Đầu tay khi đó vẽ ra đường gì trong không gian, và muốn nó vẽ đường thẳng thì phải làm khác đi điều gì?",
      ],
      exemplar: "Gợi ý đối chiếu: (1) Lực quán tính tỉ lệ với gia tốc: vận tốc nhảy tức thì là gia tốc vô hạn - lực vô hạn, cú giật hất cà phê tung khỏi ly; còn gia tốc nhảy có hạn chỉ là lực giật mức vừa phải, cỡ thang máy khởi động êm - chấp nhận được. (2) Thêm hai điều kiện biên a(0) = 0 và a(T) = 0, nâng tổng lên sáu điều kiện; theo mẹo đếm pha Khám phá: sáu hệ số, tức đa thức bậc 5 (quintic). (3) Mỗi khớp chạy đa thức riêng thì đầu tay vẽ đường cong nói chung, không thẳng: hai khớp không cùng nhịp lúc nào, thành phần ngang dọc cộng lại không triệt tiêu được độ cong. Muốn đầu tay đi thẳng phải hoạch định đồng bộ cả hai khớp theo đường thẳng trong không gian - bài nội suy Cartesian dành cho chặng sau.",
    },

    // ---------- Kết ----------
    {
      type: "paragraph",
      text: "Vậy là đủ bộ ba: động học thuận cho biết tới đâu, động học ngược tìm góc để tới đó, quỹ đạo khớp cho biết tới lúc nào và êm ra sao. Não đã có, tay đã có - một con robot xưởng giờ chỉ còn thiếu sức khỏe. Bài kế tiếp bước sang động lực học (dynamics): muốn bứt rời khối sắt nặng trịch thì motor phải mạnh cỡ nào - đúng lúc robot phải qua phòng gym tập tạ.",
    },
  ],
};
