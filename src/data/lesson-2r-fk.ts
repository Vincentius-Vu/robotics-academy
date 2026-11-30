// Bài học mẫu tương tác "Động học thuận tay robot 2 khớp (2R FK)" —
// bài học khám phá 9 pha (discovery-9) đầu tiên của RoboLab.
//
// Nguồn: agent-ctx/p1-lesson-spec-2r-fk.json (đặc tả đã qua kiểm chứng toán
// ở Gate 1). Công thức, test case, nhiệm vụ, câu hỏi dự đoán đều lấy từ đặc
// tả; câu chữ tiếng Việt viết cho người mới bắt đầu học robotics.
//
// Gắn vào module "tay-robot-va-dong-hoc" (module 9) như bài cuối cùng.

import type { LessonData } from "@/lib/types";

export const lesson2RFK: LessonData = {
  id: "l-2r-fk-mau",
  title: "Động học thuận tay robot 2 khớp (2R FK)",
  minutes: 25,
  template: "discovery-9",
  blocks: [
    // ---------- Pha 1: Thử thách kỹ thuật ----------
    {
      type: "heading",
      text: "1. Thử thách kỹ thuật: robot hàn chỉ biết mỗi góc khớp",
    },
    {
      type: "paragraph",
      text: "Nhìn cánh tay robot hàn đứng cạnh dây chuyền ô tô: mũi hàn phải đặt chính xác lên từng mối hàn thân xe, lệch vài milimet là hỏng cả chi tiết. Nhưng bộ điều khiển của robot không có mắt - nó chỉ biết mỗi khớp đang quay bao nhiêu độ. Làm sao chỉ từ vài con số góc đó, robot biết được đầu tay đang lơ lửng ở đâu trong không gian? Đó chính là câu hỏi mà bài học hôm nay dạy bạn trả lời bằng công thức.",
    },
    {
      type: "paragraph",
      text: "Bài toán này có tên gọi chính thức: động học thuận (forward kinematics, viết tắt FK). Nghe tên ghê gớm nhưng bản chất rất gần đời thường - như khi bạn nhắm mắt lại mà vẫn biết tay mình đang đưa tới đâu, vì não đếm được các khớp đã gập bao nhiêu.",
    },

    // ---------- Pha 2: Quan sát ----------
    {
      type: "heading",
      text: "2. Quan sát: tay robot 2 khớp trên màn hình",
    },
    {
      type: "paragraph",
      text: "Chúng ta làm việc với robot đơn giản nhất vẫn đúng chất robot: tay phẳng 2 khớp. Khớp vai cố định ở gốc tọa độ; đoạn thứ nhất nối vai tới khớp khuỷu; đoạn thứ hai nối khuỷu tới đầu tay. Kéo nhẹ thanh trượt góc q1 và q2 ở widget bên dưới: hai đoạn tay vẽ theo, đầu tay chạy vạch đường trên màn hình. Góc giữ nguyên thì đầu tay đứng yên - vị trí đầu tay phụ thuộc hoàn toàn vào hai con số góc, không có phép nhìn nào khác.",
    },
    {
      type: "experiment",
      id: "exp-observe",
      widget: "arm2r-fk",
      params: { L1: 1, L2: 1, q1: 0.5, q2: 0.8 },
      tasks: [
        "Kéo thanh trượt q1 chậm rãi và nhìn theo đầu tay: nó chạy theo đường cong nào?",
        "Giữ nguyên mọi góc, kéo L1 dài thêm: cả khuỷu lẫn đầu tay đổi chỗ ra sao?",
      ],
    },

    // ---------- Pha 3: Dự đoán ----------
    {
      type: "heading",
      text: "3. Dự đoán: cam kết lựa chọn trước khi biết đáp án",
    },
    {
      type: "paragraph",
      text: "Chưa vội mở công thức. Trả lời 3 câu trắc nghiệm dưới đây - mỗi lựa chọn đều có phản hồi giải thích sau khi bạn đã chốt. Dự đoán sai không sao: sai rồi mới thấy điều mình đang hiểu nhầm ở đâu. Đây là cách học của kỹ sư, không phải cách học của vẹt.",
    },
    {
      type: "predict",
      id: "pred-1",
      prompt: "Giữ q2 = 0 và tăng q1 một chút (khớp vai quay thêm ngược chiều kim đồng hồ). Đầu tay sẽ đi theo hướng nào?",
      options: [
        {
          text: "Đầu tay chạy theo một cung tròn quanh khớp vai, cả tay cứng như một khối và hướng lên trên một chút.",
          verdict: "correct",
          feedback: "Chính xác! q2 giữ nguyên nên tay giữ nguyên tư thế duỗi thẳng; cả hai đoạn như một thanh cứng dài quay quanh vai. Độ dài các đoạn không đổi nên đầu tay không đi thẳng mà bám theo cung tròn.",
        },
        {
          text: "Đầu tay đi thẳng theo phương ngang, vươn ra xa hơn về phía bên phải.",
          verdict: "plausible",
          feedback: "Nghe có vẻ hợp lý vì 'quay thêm' gợi cảm giác vươn xa ra. Nhưng độ dài hai đoạn bị khóa cứng, nên đầu tay không thể lùi ra xa thêm được - nó chỉ bám theo cung tròn quanh vai.",
        },
        {
          text: "Đầu tay đứng yên tại chỗ, vì chỉ khi đổi q2 thì đầu tay mới di chuyển.",
          verdict: "wrong",
          feedback: "Không đúng rồi: q1 là góc của khớp vai, một khớp thật sự của tay. Quay vai là quay toàn bộ cánh tay quanh điểm neo, đầu tay chắc chắn di chuyển.",
        },
      ],
      reveal: "q1 điều khiển đoạn thứ nhất nên kéo theo cả tay: đầu tay quét cung tròn quanh khớp vai, bán kính bằng độ dài cả tay đang duỗi.",
    },
    {
      type: "predict",
      id: "pred-2",
      prompt: "Tay duỗi thẳng hoàn toàn (q2 = 0) với L1 = 1 m và L2 = 1 m. Đầu tay cách khớp vai bao xa?",
      options: [
        {
          text: "2 m - bằng đúng tổng L1 + L2, vì hai đoạn nằm trên cùng một đường thẳng.",
          verdict: "correct",
          feedback: "Đúng! Khi q2 = 0, hai đoạn cùng hướng nên độ dài cộng dồn: 1 + 1 = 2 m. Đây là khoảng cách xa nhất mà đầu tay với tới được.",
        },
        {
          text: "1 m - vì mỗi đoạn chỉ dài 1 m, đầu tay ở cuối đoạn nên chỉ cách vai đúng 1 m.",
          verdict: "plausible",
          feedback: "Cách tính nghe thuyết phục nhưng sót mất đoạn thứ hai: đoạn thứ hai tiếp nối sau khuỷu cùng phương ngang, nó cộng thêm 1 m nữa vào khoảng cách, thành 2 m.",
        },
        {
          text: "0 m - hai đoạn ngược hướng nên triệt tiêu nhau, đầu tay nằm ngay khớp vai.",
          verdict: "wrong",
          feedback: "Không phải: q2 = 0 nghĩa là đoạn thứ hai nằm cùng phương với đoạn thứ nhất chứ không ngược hướng. Hai đoạn chỉ triệt tiêu nếu gập đối xứng 180 độ, rất khác tình huống duỗi thẳng.",
        },
      ],
      reveal: "Duỗi thẳng là tư thế với xa nhất: khoảng cách bằng L1 + L2 = 2 m. Gập khuỷu bất kỳ góc nào cũng làm đầu tay lại gần vai hơn.",
    },
    {
      type: "predict",
      id: "pred-3",
      prompt: "Giữ q1 = 0 và chỉ đổi q2 (quay khớp khuỷu). Đoạn nào của tay sẽ đổi hướng xoay?",
      options: [
        {
          text: "Chỉ đoạn thứ hai (khuỷu đến đầu tay) xoay quanh khớp khuỷu; đoạn thứ nhất giữ nguyên.",
          verdict: "correct",
          feedback: "Chuẩn xác! q2 là góc của riêng khớp khuỷu: nó quay đoạn thứ hai quanh khuỷu. Đoạn thứ nhất neo ở vai với q1 không đổi nên đứng im.",
        },
        {
          text: "Cả hai đoạn cùng xoay quanh khớp vai, giống như khi đổi q1.",
          verdict: "plausible",
          feedback: "Chấp nhận được khi suy vội vì hai khớp trông giống nhau. Nhưng q2 nằm ở khuỷu chứ không ở vai - nó chỉ tác động lên các đoạn phía sau nó, tức đoạn thứ hai. Chỉ q1 mới xoay cả tay quanh vai.",
        },
        {
          text: "Không đoạn nào xoay - đổi góc khuỷu chỉ làm cả tay trượt đi song song.",
          verdict: "wrong",
          feedback: "Sai rồi: mỗi khớp đều gắn với một chuyển động quay thật. Đổi q2 làm đoạn thứ hai quay quanh khuỷu, đầu tay vẽ cung tròn quanh khớp khuỷu chứ không trượt song song.",
        },
      ],
      reveal: "Nguyên tắc chuỗi: góc khớp nào chỉ tác động lên các đoạn nằm phía sau khớp đó. q1 ở vai kéo cả tay, q2 ở khuỷu chỉ kéo đoạn cuối.",
    },

    // ---------- Pha 4: Khám phá ----------
    {
      type: "heading",
      text: "4. Khám phá: cộng hai vector đặt tiếp đầu nhau",
    },
    {
      type: "paragraph",
      text: "Giờ hãy tự tìm ra manh mối. Đoạn vai đến khuỷu nghiêng góc q1: phần ngang của nó là L1·cos(q1), phần dọc là L1·sin(q1) - như tách một dầm cầu nghiêng thành phần ngang phần dọc, đúng kiểu bài toán các bạn từng làm ở phổ thông.",
    },
    {
      type: "paragraph",
      text: "Còn đoạn khuỷu đến đầu tay thì sao? Nó không quay từ gốc tọa độ - nó đứng trên lưng đoạn thứ nhất, nên bị xoay thêm góc q2 nữa: nghiêng theo góc tổng q1 + q2. Đến đây bạn tự nhận ra: tính vị trí đầu tay chính là cộng hai vector đặt tiếp đầu nhau, một bài quen thuộc từ môn hình học.",
    },
    {
      type: "tip",
      text: "Mẹo nhớ: góc của đoạn sau = góc đoạn trước + góc khớp nối chúng. Chuỗi càng dài, góc cứ cộng dồn xuống - robot học gọi đây là nguyên tắc chuỗi khớp.",
    },

    // ---------- Pha 5: Chính thức hóa ----------
    {
      type: "heading",
      text: "5. Chính thức hóa: hai công thức động học thuận",
    },
    {
      type: "paragraph",
      text: "Đặt tên cho các đại lượng: L1, L2 là độ dài hai đoạn (đơn vị mét); q1 là góc khớp vai so với trục ngang; q2 là góc khớp khuỷu so với đoạn thứ nhất. Từ phép cộng vector ở pha Khám phá, gom lại thành hai công thức gọn:",
    },
    {
      type: "example",
      title: "Công thức động học thuận tay 2 khớp (2R FK)",
      text: "x = L1·cos(q1) + L2·cos(q1 + q2)\ny = L1·sin(q1) + L2·sin(q1 + q2)\n\nÝ nghĩa từng bộ phận:\n- L1·cos(q1), L1·sin(q1): phần ngang và phần dọc của đoạn vai -> khuỷu.\n- L2·cos(q1+q2), L2·sin(q1+q2): phần ngang và phần dọc của đoạn khuỷu -> đầu tay (nghiêng theo góc tổng).\n- Quy ước: góc đo bằng radian (π/2 rad = 90 độ), quay ngược chiều kim đồng hồ là dương, gốc tọa độ đặt tại khớp vai, trục x sang phải, trục y lên trên.",
    },
    {
      type: "paragraph",
      text: "Cặp công thức bé xinh này chính là toàn bộ 'phép màu' của động học thuận: nhét vào hai góc khớp và hai độ dài, nó nhả ra tọa độ đầu tay. Robot thật ngoài xưởng cũng dùng đúng nguyên lý này, chỉ dài hơn vì nhiều khớp hơn.",
    },

    // ---------- Pha 6: Thí nghiệm ----------
    {
      type: "heading",
      text: "6. Thí nghiệm: cầm dụng cụ và khám phá",
    },
    {
      type: "paragraph",
      text: "Đến lượt bạn cầm dụng cụ: widget cho kéo 4 thanh trượt L1, L2, q1, q2 và vẽ lại tay robot tức thì, kèm bảng biến trung gian luôn hiển thị vị trí khuỷu, góc tổng q1 + q2 và công thức đã thay số. Bạn nhận 3 nhiệm vụ bên dưới. Nhiệm vụ nào cũng phải đoán trước rồi mới kéo thanh trượt để kiểm tra - đoán sai cũng là dữ liệu quý cho não của bạn.",
    },
    {
      type: "experiment",
      id: "exp-main",
      widget: "arm2r-fk",
      params: { L1: 1, L2: 1, q1: 0, q2: 1.5707963267948966 },
      tasks: [
        "Nhiệm vụ 1 - Chạm đúng điểm: đặt L1 = L2 = 1 m, chỉnh q1 = 0 và q2 = π/2 (khuỷu gập vuông góc). Kiểm tra đầu tay dừng đúng tại (1, 1) và đọc bảng biến trung gian: khuỷu nằm ở (1, 0). Trước khi kéo thanh trượt, hãy đoán trước vị trí rồi so kết quả.",
        "Nhiệm vụ 2 - Quan sát đường quét: giữ q2 = 0 và kéo q1 từ -π tới π, quan sát đầu tay quét một vòng tròn trọn vẹn quanh khớp vai. Sau đó thu nhỏ L1 xuống 0.5 m và kéo lại: đường tròn nhỏ đi. Trả lời: bán kính vùng đầu tay quét được phụ thuộc vào gì?",
        "Nhiệm vụ 3 - Điểm ngoài vùng: đặt lại L1 = L2 = 1 m và thử mọi giá trị q1, q2 để đưa đầu tay tới điểm (2.2, 0). Ghi lại điều bạn thấy và lý do: điểm này nằm ngoài vùng với tới tối đa 2 m của tay - ranh giới mà kỹ sư phải kiểm tra trước khi lắp robot vào dây chuyền.",
      ],
    },

    // ---------- Pha 7: Triển khai ----------
    {
      type: "heading",
      text: "7. Triển khai: viết công thức thành code",
    },
    {
      type: "paragraph",
      text: "Robot thật không giải công thức bằng tay - nó chạy code. Dưới đây là hàm fk2R đã soạn sẵn khung, chỉ còn 2 chỗ trống đúng ở hai dòng tính x và y. Chỗ trống chính là góc tổng của đoạn thứ hai - điền đúng là hình vẽ chạy theo. Đây là lúc bạn nghiệm ra: sửa mỗi chữ trong code là thay đổi trực tiếp vị trí đầu tay trên hình.",
    },
    {
      type: "code",
      id: "code-fk2r",
      language: "ts",
      template: "function fk2R(L1, L2, q1, q2) {\n  // Đoạn 1: từ khớp vai tới khuỷu, nghiêng góc q1\n  const elbow = {\n    x: L1 * Math.cos(q1),\n    y: L1 * Math.sin(q1),\n  };\n  // Đoạn 2: từ khuỷu tới đầu tay, nghiêng theo góc tổng\n  return {\n    x: elbow.x + L2 * Math.cos(____),\n    y: elbow.y + L2 * Math.sin(____),\n  };\n}",
      blanks: [
        {
          answer: "q1 + q2",
          hint: "Đoạn thứ hai đứng trên lưng đoạn thứ nhất nên bị nghiêng theo góc của cả hai khớp cộng lại - góc của đoạn này không chỉ là q2.",
        },
        {
          answer: "q1 + q2",
          hint: "Phần dọc của đoạn thứ hai cũng dùng đúng góc tổng ấy - công thức y đối xứng với x: chỗ trống y thay vì cos là sin.",
        },
      ],
      explanation: "Hai chỗ trống cùng một đáp án q1 + q2: công thức x và y hoàn toàn đối xứng, chỉ khác cos và sin. Đây không phải trùng hợp - mọi công thức động học thuận đều có tính đối xứng này vì cùng một góc dùng để chiếu lên cả hai trục.",
    },

    // ---------- Pha 8: Kiểm chứng ----------
    {
      type: "heading",
      text: "8. Kiểm chứng: tính tay đối chiếu mô phỏng",
    },
    {
      type: "paragraph",
      text: "Bước rèn thói quen của kỹ sư: không tin kết quả nào cho tới khi hai đường độc lập cho cùng một con số. Bảng dưới đây đối chiếu 3 cấu hình - một cột là số tính tay bằng công thức, một cột là số widget đo được. Bạn tự quay lại widget pha 6 nhập đúng bộ góc tương ứng rồi so từng dòng: mọi dòng phải khớp trong sai số 1e-9.",
    },
    {
      type: "validate",
      id: "val-2r",
      caption: "Đối chiếu giá trị tính tay (giải tích) và widget (mô phỏng) tại 3 cấu hình chuẩn, L1 = L2 = 1 m",
      rows: [
        {
          label: "Tay duỗi thẳng ngang: q1 = 0, q2 = 0",
          analytical: "(2.000, 0.000)",
          simulated: "(2.000, 0.000)",
        },
        {
          label: "Tay duỗi thẳng đứng: q1 = π/2, q2 = 0",
          analytical: "(0.000, 2.000)",
          simulated: "(1.2e-16, 2.000)",
        },
        {
          label: "Khuỷu gập vuông góc: q1 = 0, q2 = π/2",
          analytical: "(1.000, 1.000)",
          simulated: "(1.000, 1.000)",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Dòng giữa chênh nhau 1.2e-16 ở phần x: đó là cos(π/2) của máy tính - số thực trong máy không ghi được đúng 0 tuyệt đối cho cos(π/2). Chênh nhỏ hơn ngưỡng chấp nhận 1e-9 nên vẫn coi là khớp. Biết tháo gỡ kiểu này cũng là một kỹ năng kỹ sư: phân biệt sai số máy tính với sai công thức.",
    },

    // ---------- Pha 9: Suy ngẫm ----------
    {
      type: "heading",
      text: "9. Suy ngẫm: nhìn lại hành trình",
    },
    {
      type: "paragraph",
      text: "Cuối bài, dừng lại trả lời vài câu hỏi mở bằng lời của mình. Viết xong mới mở câu trả lời mẫu để tự đối chiếu - đừng đọc trước kẻo mất phần suy nghĩ.",
    },
    {
      type: "reflect",
      id: "reflect-2r",
      prompts: [
        "Vì sao đổi q2 chỉ làm xoay đoạn thứ hai quanh khớp khuỷu, chứ không xoay cả cánh tay quanh vai như khi đổi q1?",
        "Với L1 = L2 = 1 m, điểm (1, 1) có thể có tới bằng nhiều cặp góc khác nhau (ví dụ q1 = 0, q2 = π/2 hoặc q1 = π/4, q2 = 0). Điều đó nói lên điều gì về bài toán ngược (IK) mà robot thật phải giải hàng trăm lần mỗi giây?",
        "Công thức trong bài còn thiếu gì cho một robot hàn thật ngoài xưởng: nếu thêm khớp thứ ba hoặc chiều sâu không gian, bạn phải bổ sung phần nào vào phép tính?",
      ],
      exemplar: "Gợi ý đối chiếu: (1) q2 gắn ở khuỷu nên chỉ tác động lên các đoạn phía sau nó - nguyên tắc chuỗi khớp; muốn xoay cả tay quanh vai phải quay q1 ở vai. (2) Một điểm - nhiều tư thế nghĩa là bài toán ngược có nhiều nghiệm: robot thật phải chọn một nghiệm hợp lý, tránh va chạm và giữ tư thế tự nhiên - đó là cả một bài tối ưu. (3) Mỗi khớp thêm vào lại cộng thêm một vòng cos/sin vào x và y; chiều sâu không gian cần thêm trục z và góc quay quanh trục đứng - công thức sẽ dài hơn nhưng nguyên lý cộng vector vẫn y nguyên.",
    },

    // ---------- Kết ----------
    {
      type: "paragraph",
      text: "Chúc mừng! Bạn vừa đi hết một vòng học tập kiểu kỹ sư: từ vấn đề thật, dự đoán, khám phá, công thức, thí nghiệm, code, kiểm chứng tới suy ngẫm. Bài sau ta sẽ lật ngược câu hỏi: đã biết điểm đích, tìm góc khớp - động học ngược (IK), bài toán khó và hay nhất của tay robot.",
    },
  ],
};
