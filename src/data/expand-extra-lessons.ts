// Mở rộng chương trình học RoboLab: bài học bổ sung cho các module 1-8 (bản nâng cấp 2025).
// Mỗi module có một bài thứ ba, gắn theo slug của module trong src/data/content.ts.
// Dữ liệu tuân thủ chặt chẽ các kiểu dữ liệu trong src/lib/types.ts.

import type { LessonData } from "@/lib/types";

/** Bài học bổ sung (bài thứ 3) cho từng module, trỏ theo slug. */
export const extraLessonsBySlug: Record<string, LessonData[]> = {
  "robot-la-gi": [
    {
      id: "l-robot-la-gi-3",
      title: "Phân loại robot theo kiểu di chuyển",
      minutes: 6,
      blocks: [
        {
          type: "paragraph",
          text: "Robot giao hàng lăn mượt trên vỉa hè, robot hình người bước lên từng bậc cầu thang, máy xúc lội qua nền bùn còn drone rồng rắn trên ruộng đồng. Cùng là robot nhưng “dáng đi” khác nhau hẳn - và sự khác đó không phải ngẫu nhiên đâu.",
        },
        { type: "heading", text: "Bốn dáng đi chính của robot" },
        {
          type: "paragraph",
          text: "Nếu bỏ hết các chi tiết lòe loẹt ra ngoài, đại đa số robot di động hiện nay rơi vào một trong bốn nhóm dưới đây, tùy theo mặt nền và nhiệm vụ chúng phải làm.",
        },
        {
          type: "list",
          items: [
            "Chạy bánh xe: nhanh, đơn giản, dễ chế tạo và tiết kiệm pin, nhưng không leo được bậc thang hay vượt địa hình gồ ghề.",
            "Đi chân như người: leo được cầu thang, bước qua vật thấp, len lỏi nơi chật hẹp, nhưng cơ khí phức tạp và ngốn pin hơn nhiều.",
            "Chạy xích như xe tăng: bám đất mềm, lầy lội và gồ ghề rất tốt, đổi lại nặng và chậm chạp trên đường phẳng.",
            "Bay và lặn: drone bay trên không để phun thuốc và chụp ảnh, robot lặn (tiếng Anh: ROV) thăm dò đáy biển sâu nơi người không lặn xuống được.",
          ],
        },
        {
          type: "table",
          headers: ["Kiểu di chuyển", "Lợi thế", "Điểm yếu", "Ví dụ đời thực"],
          rows: [
            [
              "Bánh xe",
              "Nhanh, gọn, rẻ, tiết kiệm pin",
              "Không leo được bậc thang, dễ trượt trên đất mềm",
              "Xe giao hàng, robot hút bụi",
            ],
            [
              "Đi chân",
              "Leo được cầu thang, vượt vật cản thấp",
              "Phức tạp, đắt và tốn pin",
              "Robot Boston Dynamics leo cầu thang",
            ],
            [
              "Chạy xích",
              "Bám đất mềm và gồ ghề cực tốt",
              "Nặng, chậm và ồn trên đường phẳng",
              "Máy xúc, xe tăng công trình",
            ],
            [
              "Bay / lặn",
              "Đi được nơi không có đường, không kẹt địa hình",
              "Tốn năng lượng lớn, khó vào chỗ chật hẹp",
              "Drone phun thuốc, robot lặn thăm dò biển",
            ],
          ],
        },
        {
          type: "example",
          title: "Gặp robot, đoán dáng đi",
          text: "Xe giao hàng chở món ăn trên vỉa hè phẳng: bánh xe là đủ dùng. Robot của Boston Dynamics bước lên cầu thang ngay trong nhà: cần đôi chân biết giữ thăng bằng. Máy xúc đào hố trên nền đất mềm: dải xích giúp nó không lún xuống bùn. Drone phun thuốc trên ruộng lúa: không con đường nào tiện bằng đường trên trời.",
        },
        { type: "heading", text: "Chọn dáng đi theo nhiệm vụ, không theo độ ngầu" },
        {
          type: "paragraph",
          text: "Bài trước bạn đã thấy robot xuất hiện khắp nơi trong đời sống; bài này thêm một cách nhìn mới: mỗi robot đó đi bằng gì và vì sao. Kết luận rất thực dụng: chọn dáng đi theo mặt nền và nhiệm vụ, không phải theo độ ngầu. Nhà máy có sàn phẳng thì bánh xe thắng tuyệt đối; chỉ khi nhiệm vụ thật sự đòi hỏi leo và vượt chướng ngại, bạn mới đắn đo tới chân hay xích.",
        },
        {
          type: "tip",
          text: "Bánh xe là lựa chọn mặc định cho mọi đồ án của người mới: đơn giản, rẻ và đủ cho hầu hết nhiệm vụ trong nhà. Chỉ đổi sang kiểu khác khi nhiệm vụ thật sự cần - đó cũng là cách kỹ sư thực thụ ra quyết định.",
        },
      ],
    },
  ],
  "cam-bien": [
    {
      id: "l-cam-bien-3",
      title: "Nhiễu cảm biến và cách xử lý",
      minutes: 6,
      blocks: [
        {
          type: "paragraph",
          text: "Robot đứng im một chỗ, vậy mà số đo khoảng cách cứ nhảy loạn lên: 18, rồi 32, rồi 21, rồi 40 cm. Robot chưa hư đâu - nó đang cho bạn thấy bản chất thật của phép đo: mọi số đo đều hơi sai một chút, và phần sai đó gọi là nhiễu.",
        },
        { type: "heading", text: "Nhiễu là gì?" },
        {
          type: "paragraph",
          text: "Nhiễu (tiếng Anh: noise) là phần dao động không mong muốn trộn lẫn vào tín hiệu đo. Cảm biến không hỏng cũng không dối lòng: chúng trung thực báo lại một thế giới luôn xao động chút ít quanh giá trị thật. Triệu chứng nhận biết rất đơn giản: để robot đứng yên mà con số vẫn nhảy loạn, bạn đang nhìn thấy nhiễu chứ không phải lỗi cảm biến.",
        },
        { type: "heading", text: "Ba nguồn nhiễu" },
        {
          type: "list",
          items: [
            "Từ môi trường: ánh sáng xung quanh đổi, nhiệt độ tăng giảm đều làm cảm biến lệch số chút ít, giống cân điện tử nhấp nháy khi có gió thổi qua.",
            "Từ điện: dây cảm biến đi sát dây động cơ sẽ nhặt nhiễu điện, vì động cơ quay tạo sóng điện lan truyền xung quanh.",
            "Từ bản thân cảm biến: mỗi cảm biến chỉ đo được tới một độ chi tiết tối thiểu gọi là độ phân giải; tinh hơn mức đó nó bất lực, dù có muốn.",
          ],
        },
        { type: "heading", text: "Ba cách xử lý" },
        {
          type: "list",
          items: [
            "Lấy trung bình trượt: đọc cảm biến nhiều lần liên tiếp rồi gộp lại lấy trung bình, con số nhảy loạn sẽ được làm mượt.",
            "Bỏ giá trị ngoại lệ: nếu một phép đo cách xa hẳn đám đông còn lại thì loại nó đi, như loại điểm chấm của giám khảo chấm quá lệch lạc.",
            "Dùng hai cảm biến đối chiếu: gắn siêu âm và hồng ngoại cùng đo một vật; hai nguồn tin cùng xác nhận thì kết luận đáng tin hơn nhiều.",
          ],
        },
        {
          type: "example",
          title: "Siêu âm gặp vật mềm",
          text: "Bài trước đã nhắc: siêu âm khó đo vật mềm vì bề mặt hút âm. Hướng siêu âm vào một tấm nệm, sóng âm bị hút ngốn mất phần lớn, thời gian dội về chập chờn và con số khoảng cách nhảy vọt thất thường. Đó là lúc ba cách xử lý phía trên chứng minh giá trị: lấy trung bình trượt và đối chiếu thêm hồng ngoại, robot vẫn ước lượng được khoảng cách dùng được.",
        },
        {
          type: "tip",
          text: "Đừng bao giờ ra quyết định từ một phép đo duy nhất. Luôn đọc nhiều lần, làm mượt hoặc đối chiếu thêm nguồn khác - robot chuyên nghiệp làm vậy hàng chục lần mỗi giây.",
        },
      ],
    },
  ],
  "co-chap-hanh": [
    {
      id: "l-co-chap-hanh-3",
      title: "Servo và động cơ bước: quay chính xác từng độ",
      minutes: 6,
      blocks: [
        {
          type: "paragraph",
          text: "Bài đầu module đã giới thiệu ba loại động cơ trên giấy; bài này đào sâu hơn: vì sao servo và stepper quay đúng vị trí từng độ, trong khi động cơ DC quay xong không tự biết mình đã tới đâu? Bí mật nằm ở cách mỗi loại xử lý thông tin vị trí.",
        },
        { type: "heading", text: "Servo: động cơ biết mình đang đứng ở đâu" },
        {
          type: "paragraph",
          text: "Bên trong một servo thực chất là tổ hợp ba thứ quen thuộc: một động cơ DC nhỏ, một hộp số giảm tốc để có lực mạnh mà quay chậm lại, và một cảm biến góc luôn theo dõi trục đang quay tới đâu. Ba thứ hợp thành một đội ngũ khép kín: bạn ra lệnh quay 90 độ, động cơ quay, hộp số truyền lực, cảm biến góc báo đúng 90 rồi động cơ ngừng và giữ vị trí im như tượng. Vì servo tự biết vị trí của mình, bạn không cần đo gì thêm.",
        },
        {
          type: "paragraph",
          text: "Điều khiển servo bằng tín hiệu độ rộng xung (tiếng Anh: PWM - pulse width modulation). Nghe cao siêu nhưng ý tưởng rất cơ học: bo mạch gửi các xung điện đều đặn, xung rộng bao nhiêu thì servo quay tới góc bấy nhiêu - xung rộng hơn servo vặn thêm góc, xung hẹp lại servo vặn về. Toàn bộ phần kỹ thuật của module khép lại ở đây: biến một con số lệnh thành một góc quay thật.",
        },
        { type: "heading", text: "Động cơ bước: chia nhỏ cả vòng quay" },
        {
          type: "paragraph",
          text: "Động cơ bước (tiếng Anh: stepper) giải bài toán vị trí theo lối khác: nó chia một vòng quay thành hàng nghìn bước nhỏ đều nhau như vạch chia trên mặt đồng hồ. Mỗi lệnh chỉ khiến trục bước đúng một vạch, vì vậy chỉ cần đếm số bước là biết chính xác vị trí, hoàn toàn không cần cảm biến góc. Máy in 3D dùng stepper để đầu in di chuyển đúng từng milimet: cấu trúc đơn giản mà mỗi bước đều chắc chắn.",
        },
        {
          type: "table",
          headers: ["Loại động cơ", "Kiểm soát vị trí", "Giá", "Ứng dụng điển hình"],
          rows: [
            [
              "Động cơ DC",
              "Không tự biết vị trí, chỉ quay liên tục theo tốc độ",
              "Rẻ nhất",
              "Bánh xe robot, quạt, bơm nước",
            ],
            [
              "Servo",
              "Tự biết và giữ đúng góc nhờ cảm biến góc bên trong",
              "Trung bình",
              "Khớp tay robot, bánh lái xe mô hình",
            ],
            [
              "Stepper",
              "Biết vị trí bằng cách đếm từng bước nhỏ đều",
              "Trung bình",
              "Máy in 3D, máy cắt khắc",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Giờ bạn hiểu vì sao bài đầu tiên của module khẳng định servo hợp với khớp tay robot và stepper hợp với máy in: đúng việc, đúng loại. Bài về bánh xe và khớp cũng sáng ra hơn - mỗi khớp servo nhận một góc riêng, cộng dồn lên thành tư thế của cả cánh tay robot.",
        },
        {
          type: "tip",
          text: "Công thức chọn nhanh: cần khớp quay đến đúng vị trí rồi giữ - servo; cần quay đều liên tục như bánh xe - động cơ DC; cần di chuyển đúng từng milimet - stepper.",
        },
      ],
    },
  ],
  "logic-dieu-khien": [
    {
      id: "l-logic-3",
      title: "Chia để trị: hàm và chương trình con",
      minutes: 6,
      blocks: [
        {
          type: "paragraph",
          text: "Tưởng tượng một chương trình 200 dòng dính liền một khối như một xâu bún khổng lồ: robot chạy sai một bước, bạn phải đọc lại cả 200 dòng mới tìm ra chỗ sai nhỏ xíu. Bài trước đã có chuỗi lệnh, vòng lặp và điều kiện; hôm nay thêm công cụ cuối cùng để chương trình lớn vẫn gọn gàng: chia để trị.",
        },
        { type: "heading", text: "Hàm là gì?" },
        {
          type: "paragraph",
          text: "Hàm (tiếng Anh: function) là một đoạn lệnh được đóng gói lại, đặt tên và gọi lại được nhiều lần - giống một chương trình con bé xíu sống bên trong chương trình lớn. Viết một lần, gọi mười lần: thay vì copy đoạn lệnh né vật cản đi năm nơi, bạn chỉ cần gọi tên nó năm lần. Chương trình ngắn hẳn, sai đâu sửa đúng chỗ đó, các chỗ dùng lại tự đúng theo.",
        },
        {
          type: "example",
          title: "Chương trình đọc như câu văn",
          text: "Giả sử bạn có ba hàm: tien(2), quayTrai() và quayPhai() - tiến 2 ô, quay trái, quay phải. Chương trình né vật cản được viết gọn: tien(2) ; quayPhai() ; tien(2) - đọc lên tự nhiên như câu văn: tiến 2 ô, quay phải, tiến 2 ô. Người xem không cần lần từng dòng lệnh mà vẫn hiểu robot định làm gì.",
        },
        { type: "heading", text: "Tham số, giá trị trả về và biến cục bộ" },
        {
          type: "paragraph",
          text: "Tham số là giá trị bạn đưa vào hàm khi gọi, viết trong cặp ngoặc: hàm ten(soBuoc) nhận một con số, nên tien(2) tiến 2 ô còn tien(5) tiến 5 ô - cùng một hàm, mỗi lần gọi một số khác nhau. Hàm còn có thể trả về giá trị: hàm doKhoangCach() trả về số cm cảm biến vừa đo, phần chương trình gọi lấy số đó ra so sánh với 20 cm. Riêng biến khai báo bên trong hàm là biến cục bộ, chỉ hàm đó được dùng - giống đồ đạc trong phòng riêng của mỗi người, hàng xóm không tự tiện lấy.",
        },
        {
          type: "paragraph",
          text: "Cách dựng chương trình lớn của người có kinh nghiệm: viết khung tổng trước bằng các lời gọi hàm - chạy ra khỏi ô xuất phát, né vật cản, về đích - rồi mới điền chi tiết từng hàm một. Khung xong là nhìn thấy toàn cảnh, chi tiết điền vào đâu cũng không lạc. Đây chính là bước tiến tiếp theo trên nền chuỗi lệnh, vòng lặp và điều kiện bạn đã nắm vững từ hai bài trước.",
        },
        {
          type: "tip",
          text: "Một hàm chỉ làm đúng một việc - giống một câu văn chỉ nói một ý. Đặt tên hàm càng sát việc nó làm thì chương trình càng dễ đọc: nhìn tên là hiểu việc.",
        },
      ],
    },
  ],
  "dinh-vi": [
    {
      id: "l-dinh-vi-3",
      title: "Bản đồ ô vuông: robot vẽ nhà thay bạn",
      minutes: 7,
      blocks: [
        {
          type: "paragraph",
          text: "Robot hút bụi hôm nay quét phòng khách, tuần sau quét thêm phòng ngủ mà vẫn không đâm tường, không kẹt gầm bàn, không lạc đường. Nó không có trí nhớ siêu phàm - nó có một tấm bản đồ trong bộ nhớ, và bài này cho bạn xem robot tự vẽ bản đồ đó như thế nào.",
        },
        { type: "heading", text: "Bản đồ ô vuông là gì?" },
        {
          type: "paragraph",
          text: "Bản đồ ô vuông (tiếng Anh: occupancy grid) là cách robot ghi ngôi nhà vào bộ nhớ: chia toàn bộ không gian thành lưới ô nhỏ, giống hệt bản đồ lưới bạn đã học ở bài đầu module. Mỗi ô mang một trong ba phán quyết về thế giới quanh nó:",
        },
        {
          type: "list",
          items: [
            "Trống: robot đã đo qua và xác nhận đi được.",
            "Có vật cản: cảm biến đã bắt gặp tường, tủ hay ghế tại ô này.",
            "Chưa biết: robot chưa từng đo tới, cứ để trống chờ lần quét sau.",
          ],
        },
        { type: "heading", text: "Robot tự vẽ bản đồ như mở sương mù trong game" },
        {
          type: "paragraph",
          text: "Lúc mới bật nguồn, bản đồ toàn màu “chưa biết”, giống màn chơi chiến thuật phủ kín sương mù đen. Robot quét từng vùng bằng cảm biến, vùng nào quét được thì tô màu được: ô trống hay ô có vật cản dần hiện ra, sương mù tan theo chân robot. Cặp đôi đã học trước đó phối hợp ăn ý: robot đếm bước đi để biết mình đang ở đâu (còn gọi là đo hành trình - odometry), còn cảm biến cho biết quanh mình có gì; ghép hai thông tin lại, mỗi mảnh bản đồ mới được tô đúng vị trí. Quét lâu, khớp nhiều, bản đồ ngày càng chuẩn.",
        },
        { type: "heading", text: "Có bản đồ rồi: tìm đường ngắn nhất" },
        {
          type: "paragraph",
          text: "Bản đồ đầy đủ mở ra cánh cửa mới: không cần mò từng bước theo cảm biến như bài trước nữa. Các thuật toán tìm đường như BFS (quét lần lượt từng vòng ô quanh điểm xuất phát) hoặc A* (ưu tiên hướng về đích để tìm nhanh hơn) đọc bản đồ rồi chọn ra đường ngắn nhất né đủ mọi vật cản đã ghi. Robot dọn nhà hiện đại sở dĩ không lạc trong nhà bạn, chính là nhờ tấm bản đồ ô vuông này nằm trong bộ nhớ của nó.",
        },
        {
          type: "tip",
          text: "Đây là mảnh ghép cuối của module: bài 1 học đọc bản đồ lưới, bài 2 học né vật cản theo cảm biến, bài 3 thấy robot tự dựng bản đồ rồi tìm đường - ba tầng này đúng trật tự kỹ sư robot ngoài đời vẫn học theo.",
        },
      ],
    },
  ],
  "nguon-nang-luong": [
    {
      id: "l-nang-luong-3",
      title: "An toàn pin: sạc đúng cách",
      minutes: 6,
      blocks: [
        {
          type: "paragraph",
          text: "Pin hiếm khi hỏng vì già - phần lớn pin bị hủy sớm vì bị sạc sai cách. Bài trước đã có danh sách quy tắc sạc an toàn; bài này đi sâu hơn: pin hỏng từ đâu, bảo quản thế nào để sống lâu, và dấu hiệu nào buộc bạn ngừng dùng ngay.",
        },
        { type: "heading", text: "Ba cách sạc giết pin từ từ" },
        {
          type: "paragraph",
          text: "Ba thói quen sau đây âm thầm rút tuổi thọ pin: sạc nơi nóng như cạnh cửa sổ nắng gắt vì nhiệt cao làm pin chai dần; cắm sạc liên tục không ngắt khiến pin phồng đầu vì bị nhồi nhét quá đầy; và để pin cạn kiệt hoàn toàn rồi bỏ quên nhiều tháng - pin nằm ở mức 0% lâu ngày mất khả năng hồi phục. Nhớ lại hình ảnh bài đầu module: pin là bình nước, dòng điện là nước chảy - bình bị đun nắng, bị nhồi quá đầy hay khô kiệt lâu ngày đều hỏng cả.",
        },
        { type: "heading", text: "Bốn nguyên tắc vàng khi sạc" },
        {
          type: "list",
          items: [
            "Sạc đúng điện áp và bộ sạc của đúng loại pin, không mượn tạm bộ sạc gần đúng.",
            "Ngắt khi đầy, không cắm sạc âm ỉ nhiều ngày liên tiếp.",
            "Không sạc qua đêm hoặc lúc không có người trông nom.",
            "Bảo quản ở mức nửa đầy (khoảng 40-60% dung lượng) khi định lâu không dùng, đừng cất pin đầy 100% lẫn cạn 0%.",
          ],
        },
        {
          type: "table",
          headers: ["Loại pin", "Điểm mạnh", "Điểm yếu"],
          rows: [
            [
              "Li-ion / LiPo",
              "Mạnh, nhẹ, dung lượng lớn, gọn cho drone và robot nhỏ",
              "Nhạy nhiệt, sạc sai dễ nóng và phồng",
            ],
            [
              "NiMH",
              "Hiền hơn, an toàn và dễ chịu với người mới",
              "Nặng hơn và tự rút dần điện khi để lâu",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Dấu hiệu nguy hiểm cần thuộc lòng: pin phồng lên như chiếc bánh mì, ngửi thấy mùi chua lạ, sờ vào nóng bất thường - ngừng dùng và ngừng sạc ngay lập tức, đặt pin trên mặt cứng thoáng khí rồi xử lý theo hướng dẫn an toàn. Hai người bạn thân trong mạch robot lúc này lên sóng: cầu chì tự cắt khi dòng điện vọt quá mức, còn cảm biến nhiệt đặt sát pin báo chương trình ngừng mọi hoạt động khi nhiệt độ vượt ngưỡng an toàn.",
        },
        {
          type: "tip",
          text: "Một vụ cháy pin cỡ hạt đậu có thể đốt cả căn phòng - an toàn trước, dự án sau. Pin phồng, nóng hay có mùi lạ thì đừng tiếc rẻ: ngừng dùng ngay, phía trước bạn còn bao nhiêu đồ án nữa.",
        },
      ],
    },
  ],
  "cong-nghiep-tuong-lai": [
    {
      id: "l-cong-nghiep-3",
      title: "Cobot: robot làm việc cùng người",
      minutes: 6,
      blocks: [
        {
          type: "paragraph",
          text: "Trong nhà máy truyền thống, robot đứng làm việc sau rào sắt và đèn cảnh báo - người không được vào gần khi robot đang chạy. Thế hệ robot mới mời rào sắt đi khuất: cobot làm việc ngay chung bàn với người, và bài này cho bạn biết vì sao điều đó an toàn.",
        },
        { type: "heading", text: "Cobot là robot cộng tác" },
        {
          type: "paragraph",
          text: "Cobot (viết tắt của collaborative robot - robot cộng tác) là robot được thiết kế để làm việc trực tiếp cạnh người, không cần lồng bảo hộ. Bài trước bạn đã gặp cobot trong xưởng gỗ nhỏ; bài này mổ xẻ công thức khiến một cỗ máy đủ hiền để đứng sát người.",
        },
        { type: "heading", text: "Công thức của một cobot" },
        {
          type: "list",
          items: [
            "Lực nhỏ: sức đẩy bị giới hạn thấp, chạm vào người cũng không đủ mạnh để gây thương tích.",
            "Tốc độ chậm: di chuyển nhàn nhạt khi gần người, chỉ tăng tốc trong vùng khép kín không ai đứng.",
            "Dừng khi va chạm nhẹ: cảm biến lực phát hiện chạm thứ gì là dừng ngay tức thì, như bạn rụt tay khi chạm vật nóng.",
            "Dạy việc bằng tay kéo (tiếng Anh: lead-through - dẫn theo): người cầm cổ tay cobot dắt đi đúng đường chuyển động, cobot ghi nhớ rồi lặp lại - không cần viết một dòng code nào.",
          ],
        },
        {
          type: "paragraph",
          text: "Nhờ bốn tính chất đó, cobot phải qua các bài kiểm định an toàn quốc tế mới được phép đứng cạnh người mà không cần rào chắn. Đó là quy trình thử nghiệm chặt chẽ: đo lực đẩy tối đa, đo tốc độ, thử dừng khẩn cấp hàng nghìn lần - xong hết, cobot mới được cấp chứng chỉ an toàn để làm việc bên cạnh người lao động.",
        },
        {
          type: "example",
          title: "Dây chuyền chia việc theo điểm mạnh",
          text: "Trên một dây chuyền lắp ráp, người dùng mắt nhìn và khéo tay xếp linh kiện vào khay, cobot đứng cạnh lốc từng con ốc với lực đều như nhau suốt cả ngày. Người hết cảnh mỏi tay vì vòng lặp vặn ốc, cobot không biết mệt - mỗi bên gánh đúng phần mình giỏi nhất, đúng tinh thần bài trước: robot nhận phần lặp lại, người giữ phần khéo.",
        },
        {
          type: "paragraph",
          text: "Cobot còn mở một cánh cửa lớn: robot bước vào xưởng nhỏ, cửa hàng, trang trại - những nơi không đủ chỗ dựng rào sắt và không có kỹ sư lập trình chuyên trách. Cách dạy việc bằng tay kéo khiến người thợ bình thường cũng hướng dẫn được robot trong vài phút. Robot công nghiệp xưa chỉ sống ở nhà máy khổng lồ; cobot sống được ở bất cứ nơi nào có việc nhàm chán cần chia sẻ.",
        },
        {
          type: "tip",
          text: "Cobot không thay người - cobot đuổi những việc nhàm chán, người giữ phần khéo. Gặp câu hỏi tuyển dụng “bạn biết làm việc cùng robot chưa”, bạn đã nắm đúng tinh thần của cả module này.",
        },
      ],
    },
  ],
  "do-an-dau-tien": [
    {
      id: "l-do-an-3",
      title: "Nâng cấp xe: chạy theo vạch",
      minutes: 7,
      blocks: [
        {
          type: "paragraph",
          text: "Xe né vật cản của bạn đã chạy tròn trịa - giờ đến bước nâng cấp đúng như lời hứa cuối bài trước: biến nó thành xe chạy theo vạch, đuổi theo đường đen trên nền trắng mượt như tàu điện chạy trên ray.",
        },
        { type: "heading", text: "Thêm hai mắt mới cho xe" },
        {
          type: "paragraph",
          text: "Đúng như bài đầu module dự báo: muốn chạy theo vạch thì cần cảm biến vạch đường. Bạn thêm hai cảm biến hồng ngoại soi thẳng xuống mặt đất, đặt một bên trái và một bên phải của vạch; hồng ngoại phân biệt được mặt sáng tối trên sàn, nên khi mắt soi trúng vạch đen nó báo một kiểu, trúng nền trắng nó báo kiểu khác. Hai mắt này trở thành toàn bộ giác quan mới của xe.",
        },
        { type: "heading", text: "Logic ba tình huống" },
        {
          type: "list",
          items: [
            "Cả hai mắt cùng thấy vạch: xe đang cân đối giữa vạch, giữ nguyên đi thẳng.",
            "Mắt trái rời khỏi vạch: xe bị lệch, điều bánh lái sang phải để kéo mắt trái quay về đúng vạch.",
            "Mắt phải rời khỏi vạch: ngược lại, lái sang trái để cân trở lại.",
          ],
        },
        {
          type: "paragraph",
          text: "Mạch nội bộ của xe bây giờ là ba khối nối tiếp: cảm biến vạch đọc mặt sàn và đưa tín hiệu cho bộ điều khiển, bộ điều khiển chiếu theo logic ba tình huống rồi lệnh hai động cơ quay chênh nhau. Tái dùng đúng quy tắc “kiểm thử từng phần” của bài trước: test từng cảm biến bằng đèn báo trước (đưa mắt soi qua vạch đen rồi nền trắng xem đèn có đổi trạng thái), tiếp theo mới ghép vào chương trình tổng - nếu sau này xe chạy lệch, bạn biết phần nào từng chạy tốt để truy nguyên nhân.",
        },
        { type: "heading", text: "Chuẩn bị đường băng thử" },
        {
          type: "paragraph",
          text: "Xe cần một đường băng thử nghiệm trước khi ra sân: dán keo đen hoặc băng dính đen lên tấm bìa trắng, cong vừa phải để có đoạn thẳng lẫn khúc quanh. Quy tắc vàng của module đồ án vẫn nguyên giá trị: nâng cấp một thứ mỗi lần - lần này chỉ thêm hai cảm biến vạch, mọi phần còn lại giữ nguyên - nên khi xe có vấn đề, thủ phạm gần như chắc chắn là thứ duy nhất vừa được thêm vào.",
        },
        {
          type: "tip",
          text: "Phấn vạch trên sân cũng chạy được - nhưng nắng gắt sẽ lừa cảm biến hồng ngoại (bài về cảm biến đã cảnh báo trước), nên nếu xe tự rẽ loạn giữa trời nắng, đừng vội đổ lỗi cho code.",
        },
      ],
    },
  ],
};
