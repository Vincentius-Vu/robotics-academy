// Mở rộng chương trình học RoboLab: module 9-10 (bản nâng cấp 2025).
// Module 9: tay robot và động học. Module 10: thị giác máy cho robot.
// Văn phong và kiểu dữ liệu bám sát src/data/content.ts và src/lib/types.ts.

import type { ModuleData } from "@/lib/types";

export const modulesTayRobotThiGiac: ModuleData[] = [
  {
    slug: "tay-robot-va-dong-hoc",
    title: "Tay robot và động học",
    description:
      "Module dành cho bạn tò mò về những tay robot trong nhà máy: cấu tạo của từng khớp, cách robot với tới mọi điểm trong không gian và bàn tay gắp vật hoạt động ra sao. Học xong, bạn sẽ hiểu vì sao tay robot di chuyển uyển chuyển chẳng kém một vũ công.",
    icon: "arm",
    color: "yellow",
    order: 9,
    lessons: [
      {
        id: "l-tay-robot-1",
        title: "Cấu tạo tay robot: khớp và bậc tự do",
        minutes: 6,
        blocks: [
          {
            type: "paragraph",
            text: "Giơ một cánh tay lên và thử với lấy món đồ ở phía sau lưng: vai xoay, khuỷu gập, cổ tay lắc nhẹ - cả chuỗi chuyển động nhỏ ghép lại thành một cú với thoăn thoắt. Tay robot nhà máy làm được việc tương tự, và bí mật nằm ở cách nó được ghép từ nhiều khớp nối.",
          },
          { type: "heading", text: "Tay robot là một chuỗi khớp nối" },
          {
            type: "paragraph",
            text: "Một tay robot đúng nghĩa là chuỗi các thanh nối (link) ghép tiếp nối nhau bằng các khớp (joint), y hệt xương và khớp của cánh tay người: vai, khuỷu, cổ tay rồi bàn tay. Mỗi khớp đảm nhận một chuyển động riêng, cộng dồn lại thì bàn tay với tới được những vị trí mà một cột cứng đơ không bao giờ chạm tới. Unimate - tay robot đầu tiên mà bạn gặp ở module 1 - cũng chỉ là chuỗi khớp như vậy, nhưng đủ sức xếp và hàn chi tiết xe ô tô suốt mấy chục năm.",
          },
          { type: "heading", text: "Hai loại khớp cơ bản" },
          {
            type: "list",
            items: [
              "Khớp quay (revolute): quay quanh một trục, giống khớp vai hay khớp khuỷu của bạn. Cần cẩu công trường vươn cần xoay đưa vật liệu lên cao chính là ví dụ sống của chuỗi khớp quay cỡ lớn.",
              "Khớp trượt (prismatic): đi tới lui trên một đường thẳng, giống cánh cửa sổ trượt hoặc ngăn kéo kéo ra đẩy vào. Nhiều tay robot gắn thêm khớp trượt để thò sâu vào hộc kệ lấy hàng.",
            ],
          },
          { type: "heading", text: "Bậc tự do - thước đo sự linh hoạt" },
          {
            type: "paragraph",
            text: "Bậc tự do (DOF - degree of freedom) là số chuyển động độc lập mà robot điều khiển được. Tay người có tới khoảng 27 bậc tự do từ vai tới đầu ngón tay, nhờ vậy bạn mới lật cổ tay nhẹ nhàng đỡ ly nước đầy mà không đổ ra ngoài một giọt nào. Trong khi đó, tay robot công nghiệp thường chỉ có 4 - 6 bậc, nhưng mỗi bậc được tính toán gọn gàng đúng cho công việc cụ thể.",
          },
          {
            type: "paragraph",
            text: "Nhiều bậc tự do là con dao hai lưỡi: càng nhiều khớp robot càng linh hoạt, nhưng bài toán điều khiển càng phình to và robot càng dễ va vào chính mình. Giống như bạn chẳng cần mười lăm khớp chỉ để bưng một bát phở đặt ngay trước mặt, kỹ sư cũng không nêm thêm bậc tự do thừa thãi. Cân đối bao nhiêu bậc cho đủ việc chính là bài toán thiết kế đầu tiên của mọi tay robot.",
          },
          {
            type: "tip",
            text: "Tối nay khi giơ tay tắt đèn, hãy thử đếm xem cánh tay mình thật sự cử động được bao nhiêu khớp: vai xoay được mấy hướng, khuỷu gập ra sao, cổ tay lắc thế nào. Đếm xong bạn sẽ hiểu vì sao tạo ra một bàn tay robot hoàn hảo khiến các nhà khoa học mất cả nửa thế kỷ.",
          },
          {
            type: "paragraph",
            text: "Biết tay robot có bao nhiêu khớp mới chỉ là một nửa câu chuyện. Bài sau ta sang phần hay nhất: làm sao robot tính toán để đặt bàn tay chính xác tới từng điểm mong muốn - thứ toán học mang tên động học.",
          },
        ],
      },
      {
        id: "l-tay-robot-2",
        title: "Đưa tay tới đích: động học thuận và ngược",
        minutes: 7,
        blocks: [
          {
            type: "paragraph",
            text: "Chơi thử một trò: nhắm mắt lại và dùng đôi đũa gắp miếng thịt trong bát canh. Bạn không nhìn thấy miếng thịt, nhưng não vẫn ra lệnh cho vai xoay bao nhiêu độ, khuỷu gập bao nhiêu độ để đũa tới đúng chỗ. Tay robot làm y hệt việc đó mỗi ngày, và bộ công thức toán học đứng đằng sau mang tên động học.",
          },
          { type: "heading", text: "Hai bài toán của động học" },
          {
            type: "paragraph",
            text: "Bài toán thứ nhất là động học thuận (forward kinematics): đã biết góc của từng khớp, tính ra đầu tay đang ở đâu. Ví dụ: “vai xoay 30 độ, khuỷu gập 90 độ thì bàn tay đang lơ lửng ở đâu trong không gian?” - giống việc mô tả lại vị trí của chính cánh tay bạn từ một tư thế cho trước.",
          },
          {
            type: "paragraph",
            text: "Bài toán thứ hai là động học ngược (inverse kinematics): đã biết điểm đích, tính ngược lại từng khớp phải quay bao nhiêu độ. Khi bạn nhắm mắt gắp miếng thịt, não của bạn đang giải đúng bài toán này: nhìn đích rồi suy ra góc vai, góc khuỷu, góc cổ tay. Đó cũng chính là bài toán robot giải để mũi hàn đặt đúng mối hàn trên thân xe.",
          },
          { type: "heading", text: "Robot giải nhanh và khéo chọn nghiệm" },
          {
            type: "list",
            items: [
              "Tốc độ phi thường: robot tính lại động học ngược hàng trăm lần mỗi giây, nên đích di chuyển tới đâu là tay bám theo tới đó gần như tức thời.",
              "Một đích nhiều nghiệm: cùng một điểm đích, cánh tay có thể tới bằng nhiều tư thế khác nhau - khuỷu chĩa lên hay cụp xuống đều được.",
              "Chọn nghiệm “khỏe” nhất: robot ưu tiên tư thế gần vị trí khởi vị, đường đi ngắn và không vặn tay quờ quạng ra sau lưng, giống bạn chọn cách với đồ thoải mái nhất.",
            ],
          },
          { type: "heading", text: "Vùng làm việc - ranh giới tay với tới" },
          {
            type: "paragraph",
            text: "Vùng làm việc (workspace) là tập toàn bộ điểm mà bàn tay với tới được, thường có hình quạt hoặc hình cầu. Trước khi lắp robot vào dây chuyền, kỹ sư phải tính kỹ vùng này: điểm gắp hay điểm thả nằm lọt ra ngoài vùng là robot với mãi không tới, cả dây chuyền phải đứng chờ. Bố trí lại vị trí robot hoặc đổi tay dài hơn ngay từ khâu thiết kế luôn rẻ hơn nhiều so với sửa lỗi giữa dây chuyền đang chạy.",
          },
          {
            type: "tip",
            text: "Vì sao tay robot di chuyển “mượt” như một vũ công? Vì robot không giải động học một lần rồi đi theo kế hoạch cũ, mà giải lại liên tục từng chút một: mỗi milimet đường đi được tính toán lại, đúng như vũ công điều chỉnh từng nhịp theo bản nhạc.",
          },
          {
            type: "paragraph",
            text: "Với được rồi, nhưng cầm vật lại là chuyện khác: siết chặt quá thì dập nát, nắm lỏng tay thì rơi. Bài sau bạn sẽ gặp các “bàn tay” robot - gripper - và nghệ thuật giữ lực vừa đủ.",
          },
        ],
      },
      {
        id: "l-tay-robot-3",
        title: "Bàn tay robot: gripper và lực giữ",
        minutes: 6,
        blocks: [
          {
            type: "paragraph",
            text: "Bàn tay đã với tới món đồ, nhưng “chạm được” và “cầm được” là hai chuyện khác nhau: siết chặt quá thì cà chua nát bét, nắm lỏng tay thì ly trứng rơi ngay tại chỗ. Bài này giới thiệu các kiểu bàn tay robot và nghệ thuật giữ lực vừa đủ.",
          },
          { type: "heading", text: "Gripper - bàn tay không nhất thiết giống bàn tay người" },
          {
            type: "paragraph",
            text: "Gripper là bàn tay gắp của robot, và nó chẳng cần năm ngón xinh xắn như tay bạn. Nguyên tắc chọn rất thực tế: vật gì thì dùng tay đó, giống như bạn cầm kìm khi cần bẻ thép và cầm muỗng khi múc canh.",
          },
          {
            type: "list",
            items: [
              "Gripper kẹp hai ngón: hai ngón siết quanh vật như cái kẹp quần áo khổng lồ, hợp với hộp và khối hình học rõ ràng.",
              "Chân hút khí (vacuum gripper): hút chân không lên bề mặt vật, ôm trọn thùng hàng như bàn tay người nâng nguyên hộp sữa.",
              "Gripper điện từ: dùng nam châm hút thẳng vật kim loại - nhanh gọn với thép, tôn, phế liệu.",
              "Bàn tay mềm (soft gripper): các ngón mềm co rút ôm khít hình dáng vật, nâng niu được trứng hay cà chua không đổ vỡ.",
            ],
          },
          {
            type: "table",
            headers: ["Loại gripper", "Nguyên lý làm việc", "Vật phù hợp", "Lưu ý khi dùng"],
            rows: [
              [
                "Kẹp hai ngón",
                "Hai ngón siết quanh vật nhờ động cơ",
                "Hộp, khối hình học rõ ràng",
                "Chỉnh lực kẹp để không làm móp vật mềm",
              ],
              [
                "Chân hút khí",
                "Hút chân không vào bề mặt nhẵn",
                "Thùng carton, kính, tấm kim loại phẳng",
                "Bề mặt gồ ghề hay xơ xốp thì hút không chắc",
              ],
              [
                "Điện từ",
                "Nam châm hút vật dẫn từ",
                "Thép, sắt, phế liệu kim loại",
                "Không tác dụng với nhôm, nhựa, gỗ",
              ],
              [
                "Bàn tay mềm",
                "Ngón mềm ôm khít theo hình dáng vật",
                "Trứng, cà chua, vật dễ vỡ",
                "Lực giữ hạn chế, không nâng vật quá nặng",
              ],
            ],
          },
          { type: "heading", text: "Lực giữ phải vừa đủ" },
          {
            type: "paragraph",
            text: "Lực giữ là bài toán cân bằng: quá mạnh thì dập nát vật, quá yếu thì vật rơi ngay giữa dây chuyền. Robot cao cấp gắn cảm biến lực ngay đầu ngón tay, nên “ngón tay” cảm nhận vật bắt đầu trượt và siết thêm đúng chút cần thiết - chẳng khác gì bạn nâng niu cầm cốc trà nóng, không làm đổ cũng không làm rơi.",
          },
          {
            type: "paragraph",
            text: "Một tay robot còn có thể “đổi tay” cực nhanh nhờ bộ đổi công cụ (tool changer): gripper rời ra, công cụ khác cắm vào trong chưa tới một giây, như người thợ mộc bấm đổi mũi khoan giữa các lần khoét. Sáng gắp hộp, trưa khoan, chiều bơm keo - vẫn nguyên một cánh tay.",
          },
          {
            type: "tip",
            text: "Mẹo chọn gripper theo vật: vật trơn (kính, tôn) nghĩ ngay tới chân hút; vật dễ vỡ (trứng, cà chua) ưu tiên bàn tay mềm; vật nặng bằng kim loại cứ gọi điện từ; vật nhiều hình dáng khác nhau thì gripper kẹp chỉnh được lực là lựa chọn an toàn.",
          },
          {
            type: "paragraph",
            text: "Vậy là bạn đã có một cánh tay khỏe và biết cầm: với được, gắp được, lực lại vừa. Nhưng tay khỏe mà không có mắt thì chẳng biết vật ở đâu mà với - module tiếp theo sẽ dạy robot cách “nhìn” bằng thị giác máy.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-tay-robot-1",
        text: "Bậc tự do (DOF) của một tay robot là gì?",
        options: [
          "Số chuyển động độc lập mà robot điều khiển được",
          "Tổng khối lượng của toàn bộ tay robot tính theo kilogram",
          "Số lượng cảm biến gắn trên thân tay robot",
          "Khoảng cách xa nhất mà bàn tay với tới được",
        ],
        correctIndex: 0,
        explanation:
          "DOF (degree of freedom) đếm số chuyển động độc lập robot điều khiển được. Tay người có tới khoảng 27 bậc, còn tay robot công nghiệp thường chỉ cần 4 - 6 bậc.",
      },
      {
        id: "q-tay-robot-2",
        text: "Robot biết điểm đích cần tới, giờ phải tính xem từng khớp quay bao nhiêu độ để đặt bàn tay đúng vào điểm đó. Đây là bài toán nào?",
        options: [
          "Động học thuận, vì xuất phát từ góc của các khớp",
          "Động học ngược, vì đi ngược từ điểm đích về góc các khớp",
          "Vùng làm việc, vì liên quan tới các điểm với tới được",
          "Đổi công cụ, vì robot sắp thay gripper để gắp vật",
        ],
        correctIndex: 1,
        explanation:
          "Động học ngược (inverse kinematics) là biết đích rồi tính ngược góc các khớp. Ngược lại, từ góc khớp suy ra vị trí đầu tay mới là động học thuận - giống não bạn nhắm mắt gắp miếng thịt bằng đũa.",
      },
      {
        id: "q-tay-robot-3",
        text: "Vì sao kỹ sư phải tính vùng làm việc (workspace) trước khi lắp tay robot vào dây chuyền?",
        options: [
          "Để chọn sàn bê tông chịu nổi trọng lượng của robot",
          "Để chọn màu sơn robot cho hài hòa với dây chuyền",
          "Để chắc chắn mọi điểm cần gắp và thả đều nằm trong vùng tay với tới được",
          "Để robot không bị nhiễu điện từ dây chuyền bên cạnh",
        ],
        correctIndex: 2,
        explanation:
          "Vùng làm việc là tập điểm mà bàn tay với tới được. Tính trước để tránh tình huống điểm gắp nằm ngoài vùng: robot với mãi không tới và cả dây chuyền phải đứng chờ.",
      },
      {
        id: "q-tay-robot-4",
        text: "Cần gắp trứng gà sao cho không nứt vỏ. Gripper nào hợp lý nhất?",
        options: [
          "Gripper kẹp hai ngón siết thật chặt để trứng không thoát tay",
          "Gripper điện từ hút trứng bằng lực từ trường mạnh",
          "Chân hút khí úp lên trứng rồi bơm hút hết sức",
          "Bàn tay mềm (soft gripper) ôm quanh trứng với lực nhẹ và đều",
        ],
        correctIndex: 3,
        explanation:
          "Trứng dễ vỡ nên cần lực nhẹ và dàn đều quanh vỏ - đúng sở trường của bàn tay mềm. Kẹp chặt hay hút hết cỡ đều dồn lực vào một chỗ, nứt vỏ chỉ là chuyện sớm trễ.",
      },
    ],
  },
  {
    slug: "thi-giac-may",
    title: "Thị giác máy cho robot",
    description:
      "Module dạy robot cách “nhìn”: từ những điểm ảnh thô trong camera tới nhận diện màu, chạy theo vạch, nhận ra vật thể và đo khoảng cách. Học xong, bạn sẽ hiểu vì sao robot thường “đeo” nhiều mắt hơn cả con người.",
    icon: "eye",
    color: "green",
    order: 10,
    lessons: [
      {
        id: "l-thi-giac-1",
        title: "Robot 'nhìn' bằng camera",
        minutes: 6,
        blocks: [
          {
            type: "paragraph",
            text: "Bạn nhìn vào bức ảnh gia đình và thấy ngay ông bà đứng giữa sân; robot nhìn cùng bức ảnh đó chỉ thấy một bảng hàng triệu con số. Khoảng cách giữa cách “thấy” của bạn và cách “thấy” của máy chính là điều bài học này gỡ rối.",
          },
          { type: "heading", text: "Camera là mắt, nhưng máy “thấy” bảng số" },
          {
            type: "paragraph",
            text: "Camera chụp lại bức ảnh rồi cắt nó thành lưới các điểm ảnh (pixel), mỗi điểm mang vài con số mô tả độ sáng và màu sắc tại chỗ đó. Vì vậy robot không “nhìn” ra hình người, hình cây như bạn - nó thấy một bảng số khổng lồ. Nhiệm vụ của thị giác máy là biến bảng số ấy thành quyết định cụ thể: rẽ trái, dừng lại, gắp vật lên.",
          },
          { type: "heading", text: "Rõ hơn hay nhanh hơn?" },
          {
            type: "paragraph",
            text: "Hai con số quyết định “chất lượng mắt” của robot: độ phân giải (số điểm ảnh mỗi khung) và số khung hình mỗi giây. Ảnh càng nhiều điểm thì càng rõ chi tiết nhưng càng nhiều số phải xử lý - giống bạn chụp video 4K khiến điện thoại chạy ì ạch. Robot trong nhà máy thường chọn vừa đủ: đủ rõ để nhận vật, đủ nhanh để theo kịp dây chuyền chạy vèo vèo.",
          },
          { type: "heading", text: "Quy trình bốn bước của một cái nhìn" },
          {
            type: "list",
            items: [
              "Chụp: camera lấy về một khung ảnh từ hiện trường.",
              "Lọc nhiễu: xóa các hạt lấm tấm, vệt loang do bụi và đèn.",
              "Trích đặc trưng: chỉ giữ lại nét cần tìm - viền, mảng màu, hình dáng.",
              "Quyết định: từ đặc trưng suy ra hành động - đếm thêm một chai, dừng lại, gắp lên.",
            ],
          },
          {
            type: "example",
            title: "Đếm chai trên dây chuyền",
            text: "Một nhà máy nước uống cần đếm chai chạy trên băng chuyền. Camera chụp từng khung, lọc sạch nhiễu do đèn nhấp nháy, trích viền tròn của từng nắp chai, và cứ mỗi viền tròn trôi qua giữa màn hình là bộ đếm cộng thêm một. Không ai phải đứng canh đếm tay nữa.",
          },
          {
            type: "tip",
            text: "Robot hút bụi nhà bạn dùng camera rất rẻ vậy mà vẫn nhận ra dép, thú bông, giày để né tránh - vì xử lý ảnh khéo léo quan trọng hơn camera đắt tiền.",
          },
          {
            type: "paragraph",
            text: "Đó là cách robot “thấy” nói chung. Bài sau ta học một chiêu cụ thể mà mọi người mới học robotics đều mê: nhận màu và chạy theo vạch như những xe robot thi đấu.",
          },
        ],
      },
      {
        id: "l-thi-giac-2",
        title: "Nhận diện màu và chạy theo vạch",
        minutes: 7,
        blocks: [
          {
            type: "paragraph",
            text: "Chiếc áo đỏ và chiếc áo xanh khác nhau như đêm với ngày đối với bạn, nhưng với máy cả hai chỉ là hai dãy số nằm cạnh nhau. Vậy máy nhận màu bằng chiêu nào mà chắc tay đến vậy?",
          },
          { type: "heading", text: "Máy “nhớ” màu bằng ngưỡng" },
          {
            type: "paragraph",
            text: "Máy không gọi tên màu như bạn. Nó học màu bằng ngưỡng (threshold): bạn chọn trước một khoảng giá trị màu, mọi điểm ảnh có số màu nằm trong khoảng đó được giữ lại, phần còn lại của ảnh bị gạt bỏ. Vật mang màu cần tìm nổi lên như được tô sáng bằng bút huỳnh quang, và từ đấy robot chỉ làm việc với “vùng màu” sạch sẽ thay vì hàng triệu điểm lộn xộn.",
          },
          {
            type: "paragraph",
            text: "Số màu thường được ghi bằng ba kênh RGB (đỏ - lục - lam) trộn vào nhau. Rắc rối là khi ánh sáng phòng thay đổi, cả ba kênh cùng nhảy loạn: đỏ chói thành đỏ sậm và ngưỡng đặt cứng lập tức trượt mất mục tiêu. Vì thế khi lập trình theo màu, người ta thường đổi sang HSV (hue - saturation - value), tách màu thành ba trục “sắc - đậm - sáng”, riêng trục sáng gánh trọn phần thay đổi của đèn. Chiếc áo vẫn giữ nguyên sắc đỏ dù đèn vàng hay đèn trắng - nhờ vậy ngưỡng màu bền hơn hẳn.",
          },
          { type: "heading", text: "Xe chạy theo vạch (line follower)" },
          {
            type: "paragraph",
            text: "Mô hình kinh điển của robotics giải trí lẫn học tập: xe robot có camera quay xuống đất, nhìn vạch đen trên nền trắng và tự “lái” bám theo vạch không rời một tấc. Vòng điều khiển lặp đi lặp lại chỉ ba nhịp:",
          },
          {
            type: "list",
            items: [
              "Nhìn: camera tìm vạch và đo độ lệch tâm - vạch lệch về bên nào, lệch bao xa.",
              "Tính: bộ điều khiển đổi độ lệch thành lệnh lái cho bánh xe.",
              "Lái: điều khiển theo tỉ lệ - sai bao nhiêu thì bẻ lại bấy nhiêu: lệch nhiều lái mạnh, lệch ít lái nhẹ, chẳng khác gì bạn đạp xe chỉnh tay lái khi thấy lằn vạch kẻ đường.",
            ],
          },
          {
            type: "example",
            title: "Phân loại kẹo theo màu",
            text: "Băng chuyền nhà máy kẹo chở viên kẹo vàng và đỏ lẫn vào nhau. Camera soi màu từng viên nhờ ngưỡng màu, và cánh tay robot gạt từng viên vào đúng thùng màu của nó. Cả vòng lọc - trích - quyết định chạy gọn trong một giây, nhanh hơn cả đội nhân viên nhanh tay nhất.",
          },
          {
            type: "tip",
            text: "Ánh sáng thay đổi là kẻ thù số một của nhận màu: cùng một tờ giấy, dưới đèn vàng và dưới nắng chụp ra hai “màu” khác nhau. Chiếu sáng ổn định - đèn có chao chắn, né cửa sổ nắng chiếu - quan trọng không kém bản thân camera.",
          },
          {
            type: "paragraph",
            text: "Nhận màu là chiêu đơn giản mà mạnh. Bài sau ta nâng cấp “bộ não thị giác” lên đẳng cấp cao hơn: nhận ra vật thể là gì và biết nó cách robot bao xa.",
          },
        ],
      },
      {
        id: "l-thi-giac-3",
        title: "Nhận diện vật thể và đo độ sâu",
        minutes: 7,
        blocks: [
          {
            type: "paragraph",
            text: "Trong kho hàng, các thùng hàng trôi trên băng chuyền với vị trí và hướng lộn xộn. Tay robot khỏe đến mấy cũng vô dụng nếu không biết thùng nằm ở đâu, xa bao nhiêu. Thị giác máy cấp cao hơn sẽ trả lời cả hai câu hỏi đó.",
          },
          { type: "heading", text: "Nhận diện vật thể: “khoanh hộp” quanh vật" },
          {
            type: "paragraph",
            text: "Nhận diện vật thể (object detection) dựa trên việc tìm đặc trưng (feature) - nét riêng để nhận ra vật: viền tròn của nắp chai, bốn góc vuông của thùng hàng, hay những đặc trưng học từ dữ liệu (machine learning) đúc ra từ hàng triệu ảnh mẫu. Ghép đủ đặc trưng, máy “khoanh hộp” (bounding box) quanh vật rồi gắn nhãn: người đi bộ, thùng hàng, xe máy. Xe tự hành dùng chiêu này ròng rã để né người qua đường và đọc biển số.",
          },
          { type: "heading", text: "Đo độ sâu: vật cách mình bao xa" },
          {
            type: "list",
            items: [
              "Camera stereo: hai camera đặt cạnh nhau như đôi mắt người, so ảnh trái và ảnh phải - vật càng gần, hai ảnh lệch nhau càng nhiều.",
              "Cảm biến đốm bay (ToF - Time of Flight): bắn chùm đốm sáng về phía vật rồi đo thời gian đốm bay về, y như dơi cách echo để định vị.",
              "Radar và lidar trên xe tự hành: quét sóng vô tuyến hoặc tia laser khắp mặt đường, đo khoảng cách từng tia một.",
            ],
          },
          {
            type: "table",
            headers: ["Cách đo độ sâu", "Nguyên lý", "Tầm xa", "Chi phí"],
            rows: [
              [
                "Camera stereo (hai mắt)",
                "So ảnh trái - ảnh phải, lệch nhiều nghĩa là gần",
                "Vài mét tới chục mét",
                "Thấp - dùng camera thường",
              ],
              [
                "Cảm biến đốm bay (ToF)",
                "Bắn đốm sáng, đo thời gian bay tới - về",
                "Gần, cỡ vài mét",
                "Trung bình",
              ],
              [
                "Radar / Lidar",
                "Bắn sóng vô tuyến hoặc tia laser, đợi phản hồi",
                "Xa, tới hàng trăm mét",
                "Cao",
              ],
            ],
          },
          { type: "heading", text: "Bắt vật bằng mắt: điều phối mắt - tay" },
          {
            type: "paragraph",
            text: "Camera gắn trên tay robot nhìn thấy vật, nhưng ảnh chỉ trả về vị trí “trên màn hình” (toạ độ ảnh) chứ chưa phải “trong không gian” (toạ độ tay). Bộ điều khiển chuyển từ toạ độ ảnh sang toạ độ tay - quá trình gọi là điều phối mắt - tay (eye-hand coordination) - rồi bàn tay lướt thẳng tới vật, không quờ quạng chút nào. Cũng chính là cách bạn nhìn cốc nước rồi tay với tới liền, không phải dò dẫm từng chút.",
          },
          {
            type: "tip",
            text: "Vì sao robot thường “đeo” nhiều mắt hơn người? Vì mỗi loại mắt mạnh một việc: camera màu soi bề mặt, ToF đo gần, lidar quét xa. Ghép lại, robot thấy “đầy đủ” hơn một cặp mắt người - giống bạn có kính cận đi làm, kính râm ra biển, kính bơi xuống hồ, mỗi chiếc đúng một việc.",
          },
          {
            type: "paragraph",
            text: "Chúc mừng bạn đã nhìn trọn vẹn “đôi mắt” của robot! Hãy sang phần kiểm tra cuối module để tự tin khép lại hành trình thị giác máy - rồi mang cả cánh tay lẫn đôi mắt vào những dự án thực chiến của riêng bạn.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-thi-giac-1",
        text: "Một điểm ảnh (pixel) thực chất là gì?",
        options: [
          "Một con chip cảm biến nhỏ gắn ở đầu ngón tay robot",
          "Một tia sáng mà camera tự chiếu vào vật để dò đường",
          "Một ô nhỏ trong lưới ảnh, mang vài con số mô tả độ sáng và màu",
          "Đơn vị đo kích thước vật thể tính bằng milimet",
        ],
        correctIndex: 2,
        explanation:
          "Ảnh trong máy là lưới các điểm ảnh, mỗi điểm mang vài con số về độ sáng và màu. Robot “thấy” bảng số đó chứ không thấy hình như con người.",
      },
      {
        id: "q-thi-giac-2",
        text: "Vì sao khi lập trình nhận màu người ta thường chọn HSV thay vì RGB?",
        options: [
          "Vì HSV tách riêng sắc - đậm - sáng nên ánh sáng đổi màu vẫn nhận được",
          "Vì RGB chỉ hiển thị được trên màn hình, robot không đọc được",
          "Vì HSV là màu riêng của camera đắt tiền, camera rẻ không có",
          "Vì HSV chứa được nhiều điểm ảnh hơn trong một khung hình",
        ],
        correctIndex: 0,
        explanation:
          "Khi đèn đổi, cả ba kênh RGB cùng nhảy loạn khiến ngưỡng màu trượt mục tiêu. HSV tách riêng trục “sắc” nên sắc đỏ vẫn là sắc đỏ dù đèn vàng hay trắng - ngưỡng màu bền hơn hẳn.",
      },
      {
        id: "q-thi-giac-3",
        text: "Cặp camera stereo đo độ sâu của vật thể dựa vào cái gì?",
        options: [
          "Dựa vào tia laser quét vật rồi vẽ nên đốm bay",
          "Dựa vào việc so ảnh trái và ảnh phải: vật càng gần hai ảnh lệch nhau càng nhiều",
          "Dựa vào nhiệt độ vật thể qua hai ống kính khác nhau",
          "Dựa vào âm thanh mà vật tự phát ra khi di chuyển",
        ],
        correctIndex: 1,
        explanation:
          "Stereo đặt hai camera cạnh nhau như đôi mắt người rồi so ảnh trái - ảnh phải: vật càng gần, hai ảnh lệch nhau càng nhiều, từ đó tính ra độ sâu. Tia laser quét là việc của lidar, không phải stereo.",
      },
      {
        id: "q-thi-giac-4",
        text: "Robot gắp hàng trên băng chuyền, hàng nằm lẫn lộn ngẫu nhiên. Thị giác máy giúp robot làm gì ở đây?",
        options: [
          "Để phát wifi nhanh hơn khi truyền lệnh cho tay robot",
          "Để đổi màu gripper theo màu của từng món hàng",
          "Để đo pin robot còn bao nhiêu trước mỗi lần gắp",
          "Để xác định vị trí và hình dáng từng vật, hướng tay robot tới đúng chỗ",
        ],
        correctIndex: 3,
        explanation:
          "Khi hàng nằm ngẫu nhiên, robot cần “nhìn” để khoanh hộp từng vật, xác định vị trí của nó trong không gian rồi điều phối mắt - tay đưa gripper tới đúng điểm gắp.",
      },
    ],
  },
];
