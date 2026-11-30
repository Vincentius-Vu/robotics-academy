// Mô-đun 5-8 của chương trình học RoboLab (nội dung gốc).
import type { ModuleData } from "@/lib/types";

export const modulesPart2: ModuleData[] = [
    {
      slug: "dinh-vi",
      title: "Định vị và né vật cản",
      description:
        "Một robot giỏi phải biết mình đang ở đâu và đường nào là an toàn. Module cuối giới thiệu bản đồ lưới dùng trong phần mô phỏng và thuật toán né vật cản đầu tiên của bạn.",
      icon: "compass",
      color: "teal",
      order: 5,
      lessons: [
        {
          id: "l-dinh-vi-1",
          title: "Bản đồ lưới và chuyển động của robot",
          minutes: 6,
          blocks: [
            {
              type: "paragraph",
              text: "Để giao món ăn đến đúng bàn số 7, robot giao hàng cần biết mình đang đứng đâu và bàn 7 nằm về hướng nào. Trong khóa học này, chúng ta dùng cách mô tả đơn giản và phổ biến nhất: bản đồ lưới.",
            },
            { type: "heading", text: "Bản đồ lưới hoạt động thế nào?" },
            {
              type: "paragraph",
              text: "Bản đồ lưới chia mặt phẳng thành các ô vuông đều nhau như bàn cờ. Mỗi ô có địa chỉ gồm hai số: x là số thứ tự cột tính từ trái sang phải (cột đầu tiên là 0) và y là số thứ tự hàng tính từ trên xuống (hàng đầu tiên là 0). Ví dụ ô (2, 1) nghĩa là cột thứ ba tính từ trái, hàng thứ hai tính từ trên. Chú ý quan trọng: mọi thứ tự đều bắt đầu từ số 0 chứ không phải số 1.",
            },
            { type: "heading", text: "Bốn hướng của robot" },
            {
              type: "list",
              items: [
                "Bắc: nhìn lên phía trên bản đồ, mỗi lần tiến làm y giảm đi 1.",
                "Đông: nhìn sang phải, mỗi lần tiến làm x tăng thêm 1.",
                "Nam: nhìn xuống dưới, mỗi lần tiến làm y tăng thêm 1.",
                "Tây: nhìn sang trái, mỗi lần tiến làm x giảm đi 1.",
              ],
            },
            {
              type: "paragraph",
              text: "Robot luôn đứng tại một ô và quay mặt về một trong bốn hướng trên. Lệnh TIẾN đưa robot đi một ô theo hướng mặt đang hướng; lệnh QUAY TRÁI hoặc QUAY PHẢI đổi hướng ngay tại chỗ mà không di chuyển. Trong phần mô phỏng, ô có cờ chính là đích cần tới, còn các ô tường thì không cho phép đi qua.",
            },
            {
              type: "example",
              title: "Đọc địa chỉ như người chơi cờ",
              text: "Robot đứng tại ô (0, 3) hướng về phía bắc trên bản đồ 4x4, cần tới ô (0, 0). Nó chỉ cần TIẾN ba lần, vì mỗi lần tiến về phía bắc làm y giảm 1: từ 3 xuống 2, rồi 1, rồi 0 - đúng chỗ có cờ.",
            },
            {
              type: "tip",
              text: "Trước khi lập trình bất kỳ lượt chơi nào, hãy ghi ra giấy vị trí xuất phát, hướng mặt và tọa độ đích. Đọc bản đồ thành thạo là kỹ năng nền cho mọi thuật toán tìm đường sau này.",
            },
          ],
        },
        {
          id: "l-dinh-vi-2",
          title: "Thuật toán né vật cản đơn giản",
          minutes: 6,
          blocks: [
            {
              type: "paragraph",
              text: "Thuật toán nghe có vẻ cao siêu nhưng thực chất chỉ là trình tự các bước suy nghĩ. Trong bài này, bạn sẽ viết được thuật toán đầu tiên giúp robot tự né tường mà không cần biết trước bản đồ.",
            },
            { type: "heading", text: "Thuật toán là gì?" },
            {
              type: "paragraph",
              text: "Thuật toán là dãy các bước rõ ràng, làm theo đúng thứ tự thì đạt được mục tiêu - công thức nấu một món ăn cũng là một thuật toán. Với robot né vật cản, thuật toán dựa trên dữ liệu cảm biến khoảng cách: cứ tiến về phía trước, và khi phát hiện vật cản quá gần thì chọn hướng khác để vòng qua.",
            },
            {
              type: "example",
              title: "Thuật toán né vật cản đầu tiên của bạn",
              text: "LẶP MÃI MÃI { NẾU phía trước trống THÌ TIẾN ; NGƯỢC LẠI THÌ QUAY PHẢI } - robot ưu tiên đi thẳng; nếu phía trước có tường, nó xoay sang hướng khác rồi tiếp tục. Ở mức mô phỏng số 3, nhờ thuật toán này robot đi dọc cột ngoài cùng bên trái, gặp tường chắn thì rẽ và cuối cùng băng qua hàng trên cùng để tới cờ.",
            },
            { type: "heading", text: "Kết hợp bản đồ và cảm biến" },
            {
              type: "paragraph",
              text: "Có hai cách tìm đường: dùng bản đồ đã biết để tính sẵn lộ trình từng bước, hoặc để robot tự cảm nhận và ứng phó tại chỗ như thuật toán vừa rồi. Robot giao hàng trong kho dùng bản đồ vì nhà kho vạch rõ tuyến đường; robot thám hiểm trên sao Hỏa phải tự né vì không ai cập nhật bản đồ cho nó. Trong phần mô phỏng, bạn sẽ được thử cả hai cách.",
            },
            {
              type: "tip",
              text: "Bí quyết khi robot đi vòng vo: đừng thêm lệnh lung tung. Hãy dừng lại, vẽ lại các bước robot đã đi trên giấy lưới, chỉ ra bước nào dẫn vào ngõ cụt rồi sửa đúng chỗ đó - đây chính là cách kỹ sư gỡ lỗi chương trình.",
            },
          ],
        },
      ],
      quiz: [
        {
          id: "q-dinh-vi-1",
          text: "Trên bản đồ lưới, ô (1, 2) nằm ở đâu?",
          options: [
            "Cột thứ nhất tính từ phải, hàng thứ hai tính từ dưới",
            "Ô chính giữa bản đồ",
            "Cột thứ ba tính từ trái, hàng thứ hai tính từ trên",
            "Cột thứ hai tính từ trái, hàng thứ ba tính từ trên",
          ],
          correctIndex: 3,
          explanation:
            "Trên bản đồ lưới, x là số thứ tự cột tính từ trái và y là số thứ tự hàng tính từ trên, đều bắt đầu từ 0. Vậy ô (1, 2) nằm ở cột thứ hai từ trái và hàng thứ ba từ trên.",
        },
        {
          id: "q-dinh-vi-2",
          text: "Robot đang hướng về phía bắc. Sau khi thực hiện một lệnh TIẾN, tọa độ của robot thay đổi thế nào?",
          options: [
            "y tăng thêm 1",
            "x giảm đi 1",
            "y giảm đi 1",
            "x tăng thêm 1",
          ],
          correctIndex: 2,
          explanation:
            "Hướng bắc nghĩa là nhìn lên phía trên bản đồ, nên mỗi lần TIẾN đưa robot lên một ô, tức là y giảm đi 1 còn x giữ nguyên.",
        },
        {
          id: "q-dinh-vi-3",
          text: "Thuật toán “NẾU phía trước trống THÌ TIẾN, NGƯỢC LẠI THÌ QUAY PHẢI” hoạt động dựa vào điều gì?",
          options: [
            "Bản đồ đã biết trước toàn bộ tường trong bản đồ",
            "Con số may mắn do người lập trình chọn",
            "Thời gian đếm ngược của mỗi lượt chơi",
            "Tín hiệu cảm biến đo phía trước robot tại từng bước",
          ],
          correctIndex: 2,
          explanation:
            "Thuật toán này không cần bản đồ; robot tự quyết định từng bước dựa trên dữ liệu cảm biến phía trước, nên có thể ứng phó với vật cản xuất hiện bất ngờ.",
        },
      ],
    },
    {
      slug: "nguon-nang-luong",
      title: "Nguồn điện và năng lượng",
      description:
        "Robot muốn chạy thì phải có điện, nhưng điện đến từ đâu và chứa ở đâu? Module này giải thích điện áp, dòng điện, các loại pin phổ biến và cách quản lý năng lượng để robot hoạt động lâu hơn với nguồn sạc an toàn.",
      icon: "battery",
      color: "orange",
      order: 6,
      lessons: [
        {
          id: "l-nang-luong-1",
          title: "Robot ăn gì? Pin và nguồn điện",
          minutes: 6,
          blocks: [
            {
              type: "paragraph",
              text: "Con người ăn cơm để có sức làm việc, còn robot “ăn” điện để chạy động cơ, sáng đèn và xử lý lệnh. Hiểu về nguồn điện giúp bạn chọn pin phù hợp và tránh những sự cố đáng tiếc khi robot đang chạy dở việc.",
            },
            { type: "heading", text: "Điện áp và dòng điện - hình ảnh ống nước" },
            {
              type: "paragraph",
              text: "Hãy tưởng tượng điện chạy trong dây như nước chảy trong ống dẫn. Điện áp (đo bằng vôn, ký hiệu V) giống áp lực nước: áp lực càng lớn, nước và điện được đẩy đi càng mạnh. Dòng điện (đo bằng ampe, ký hiệu A) giống lượng nước chảy qua một điểm trong mỗi giây. Đèn LED chỉ cần dòng rất nhỏ, còn động cơ khi khởi động “uống” dòng lớn gấp nhiều lần.",
            },
            { type: "heading", text: "Ba loại pin thường gặp trên robot" },
            {
              type: "table",
              headers: ["Loại pin", "Điện áp", "Ưu điểm", "Lưu ý"],
              rows: [
                [
                  "Pin kiềm (AA, AAA)",
                  "Khoảng 1,5 V mỗi viên",
                  "Rẻ, dễ mua ở mọi cửa hàng, giữ điện lâu khi chưa dùng",
                  "Không sạc lại được và dung lượng thấp nên tốn kém về lâu dài",
                ],
                [
                  "Pin NiMH sạc được",
                  "Khoảng 1,2 V mỗi viên",
                  "Sạc dùng lại được hàng trăm lần, an toàn cho người mới",
                  "Tự xả điện dần khi để không, nên sạc lại trước mỗi lần dùng",
                ],
                [
                  "Pin Li-ion / LiPo",
                  "Khoảng 3,7 V mỗi cell",
                  "Nhẹ, dung lượng lớn, là lựa chọn của điện thoại và drone",
                  "Nhạy cảm với va đập, cần bộ sạc chuyên dụng và dùng rất cẩn thận",
                ],
              ],
            },
            { type: "heading", text: "Dung lượng pin - mAh nói lên điều gì?" },
            {
              type: "paragraph",
              text: "Dung lượng pin đo bằng mAh (mili-ampe giờ) cho biết pin “chứa” được bao nhiêu điện, giống dung tích của bình nước. Pin 2000 mAh có thể cấp dòng 2000 mA trong một giờ, hoặc dòng 500 mA trong khoảng bốn giờ. Robot rút dòng càng lớn thì pin cạn càng nhanh.",
            },
            { type: "heading", text: "Ngân sách năng lượng của robot" },
            {
              type: "paragraph",
              text: "Kỹ sư thường lập “ngân sách năng lượng”: liệt kê từng bộ phận ăn bao nhiêu mA rồi cộng lại. Con số tổng này đem so với dung lượng pin sẽ cho biết robot chạy được bao lâu trước khi cần sạc lại - giống bạn lập kế hoạch chi tiêu tiền tiêu vặt cho cả tuần.",
            },
            {
              type: "example",
              title: "Lập ngân sách cho một robot nhỏ",
              text: "Vi điều khiển tiêu thụ khoảng 50 mA, hai động cơ bánh xe mỗi cái khoảng 200 mA khi chạy, cảm biến khoảng cách khoảng 30 mA. Cộng lại, robot dùng trung bình khoảng 480-500 mA, nên pin 2000 mAh nuôi robot được khoảng 4 giờ làm việc.",
            },
            {
              type: "tip",
              text: "An toàn với pin LiPo: không chọc thủng hoặc để pin bị ép, không sạc khi vắng người trông nom, và ngừng dùng ngay khi pin phồng, nóng hoặc có mùi lạ.",
            },
          ],
        },
        {
          id: "l-nang-luong-2",
          title: "Tiết kiệm pin và sạc an toàn",
          minutes: 6,
          blocks: [
            {
              type: "paragraph",
              text: "Pin là nguồn sống duy nhất của robot di động, và dường như luôn cạn đúng lúc đang cần. Bài này chia sẻ những cách thực tế giúp robot chạy được lâu hơn cùng những quy tắc sạc pin an toàn.",
            },
            { type: "heading", text: "Động cơ - kẻ ăn nhiều nhất" },
            {
              type: "paragraph",
              text: "Trong hầu hết robot di động, động cơ tiêu thụ nhiều điện nhất, gấp nhiều lần bộ điều khiển và cảm biến cộng lại. Vì vậy, tiết kiệm pin trước hết là tiết kiệm thời gian động cơ quay: cho robot dừng ngay khi đến nơi, chạy chậm khi không cần nhanh và tránh để bánh xe quay mỏng khi robot bị chặn.",
            },
            { type: "heading", text: "Duty cycle - làm việc rồi nghỉ" },
            {
              type: "paragraph",
              text: "Duty cycle là tỉ lệ thời gian một bộ phận hoạt động trong một chu kỳ. Robot quét nhà chạy ba giây rồi nghỉ một giây có duty cycle 75% cho động cơ. Giảm được duty cycle nghĩa là giảm trực tiếp điện tiêu thụ - giống đi bộ xen kẽ nghỉ chân giúp bạn đi được xa hơn.",
            },
            { type: "heading", text: "Chế độ ngủ của bộ não" },
            {
              type: "paragraph",
              text: "Vi điều khiển có chế độ ngủ (sleep mode): khi không có việc phải làm, nó tắt bớt hoạt động nội bộ và chỉ tiêu thụ dòng rất nhỏ, giống điện thoại tắt màn hình khi không dùng. Robot thật thường cho bộ não ngủ giữa hai lần đọc cảm biến để kéo dài thời gian chạy.",
            },
            {
              type: "example",
              title: "Ước tính thời gian chạy của robot",
              text: "Pin 2000 mAh, robot tiêu thụ trung bình 500 mA: thời gian chạy khoảng 2000 chia 500, tức 4 giờ. Con số thực tế thường thấp hơn một chút vì pin đã cũ, trời lạnh và động cơ có lúc rút dòng cao hơn mức trung bình.",
            },
            { type: "heading", text: "Cầu chì - người gác an toàn" },
            {
              type: "paragraph",
              text: "Khi hai dây điện chạm vào nhau gây ngắn mạch, dòng điện tăng vọt có thể làm cháy dây và cả pin. Cầu chì tự cắt mạch khi dòng vượt mức cho phép, giống aptomat trong nhà bạn. Cầu chì đã cắt phải thay cái mới, nhưng nó vừa cứu toàn bộ mạch điện của robot.",
            },
            { type: "heading", text: "Quy tắc sạc an toàn" },
            {
              type: "list",
              items: [
                "Dùng đúng loại bộ sạc cho đúng loại pin, không sạc pin LiPo bằng bộ sạc của loại pin khác.",
                "Sạc trên mặt phẳng cứng, thoáng khí, không đặt pin đang sạc trên giường hoặc trong hộp kín.",
                "Không sạc khi đi ngủ hoặc vắng nhà lâu; luôn có người ở gần nơi sạc.",
                "Ngừng sạc ngay khi pin nóng, phồng hoặc có mùi lạ.",
                "Không để pin cạn kiệt hoàn toàn rồi mới sạc, và không cắm sạc liên tục nhiều ngày.",
              ],
            },
            {
              type: "tip",
              text: "Thói quen tốt: sạc đầy pin vào buổi tối trước ngày thực hành và luôn dự phòng một bộ pin đã sạc sẵn. Robot có nguồn tốt là robot sẵn sàng học cùng bạn.",
            },
          ],
        },
      ],
      quiz: [
        {
          id: "q-nang-luong-1",
          text: "Trong hình ảnh so sánh với ống nước, điện áp giống điều gì?",
          options: [
            "Áp lực nước đẩy nước chảy trong ống",
            "Lượng nước chảy qua một điểm mỗi giây",
            "Chiều dài của đoạn ống dẫn nước",
            "Nhiệt độ của nước trong ống",
          ],
          correctIndex: 0,
          explanation:
            "Điện áp giống áp lực nước: nó đẩy điện chạy trong dây dẫn và được đo bằng vôn (V). Còn lượng điện chảy qua mỗi giây là dòng điện, đo bằng ampe (A).",
        },
        {
          id: "q-nang-luong-2",
          text: "Robot dùng pin 2000 mAh và tiêu thụ trung bình 500 mA. Robot chạy được khoảng bao lâu?",
          options: [
            "Khoảng 2 giờ",
            "Khoảng 4 giờ",
            "Khoảng 8 giờ",
            "Khoảng 10 giờ",
          ],
          correctIndex: 1,
          explanation:
            "Chia dung lượng pin cho dòng tiêu thụ: 2000 chia 500 bằng 4 giờ. Thực tế thường thấp hơn một chút do pin cũ và động cơ có lúc rút dòng lớn hơn mức trung bình.",
        },
        {
          id: "q-nang-luong-3",
          text: "Điều nào sau đây KHÔNG phải là cách sạc pin an toàn?",
          options: [
            "Dùng bộ sạc phù hợp với loại pin đang dùng",
            "Sạc trên mặt phẳng cứng, thoáng khí, có người ở gần",
            "Đặt pin đang sạc lên giường rồi đi ngủ",
            "Ngừng sạc ngay khi pin nóng hoặc phồng bất thường",
          ],
          correctIndex: 2,
          explanation:
            "Pin đang sạc đặt trên vật mềm như giường, gối dễ tích nhiệt và gây cháy. Quy tắc an toàn là sạc trên mặt cứng thoáng khí và luôn có người trông nom.",
        },
      ],
    },
    {
      slug: "cong-nghiep-tuong-lai",
      title: "Robot trong công nghiệp và tương lai",
      description:
        "Robot không chỉ sống trong phòng thí nghiệm: chúng hàn thân xe, chở kệ hàng trong kho và thăm đồng ruộng. Module này đưa bạn đi vòng qua thế giới robot công nghiệp và chỉ ra những nghề nghiệp đang mở cửa cho bạn trong tương lai.",
      icon: "factory",
      color: "fuchsia",
      order: 7,
      lessons: [
        {
          id: "l-cong-nghiep-1",
          title: "Robot trong nhà máy và nông trại",
          minutes: 6,
          blocks: [
            {
              type: "paragraph",
              text: "Nếu nhà máy có tường trong suốt, bạn sẽ thấy hàng trăm robot đang làm việc cùng nhau: hàn thân xe, chở kệ hàng, phân loại bưu kiện. Ra ngoài đồng quê, drone và robot nông nghiệp cũng đang thay đổi cách canh tác. Bài này giới thiệu những “đồng nghiệp máy móc” phổ biến nhất.",
            },
            { type: "heading", text: "Trong nhà máy và kho hàng" },
            {
              type: "list",
              items: [
                "Tay robot công nghiệp: hàn, sơn và lắp ráp linh kiện với độ chính xác cao, làm việc liên tục nhiều giờ không mệt mỏi.",
                "AGV và AMR: xe tự hành chở thùng hàng và kéo cả kệ hàng đi khắp kho mà không cần người lái.",
                "Robot phân loại: nhìn từng món đồ trên băng chuyền rồi đẩy hoặc gắp vào đúng giỏ theo chủng loại và địa chỉ.",
              ],
            },
            {
              type: "paragraph",
              text: "AGV (xe dẫn hướng tự động) chạy theo vạch sơn hoặc dây từ tính được bố trí sẵn trên sàn, giống tàu điện chạy trên ray. AMR (robot di động tự chủ) thông minh hơn: tự đọc bản đồ và tự tìm đường, biết vòng qua người và vật cản xuất hiện giữa chừng.",
            },
            { type: "heading", text: "Trên nông trại" },
            {
              type: "list",
              items: [
                "Drone nông nghiệp: phun thuốc đều khắp ruộng nhanh hơn gấp nhiều lần người đi bộ, đồng thời chụp ảnh để giám sát sức khỏe cây trồng.",
                "Robot thu hoạch: nhận biết quả chín bằng camera rồi hái hoặc gặt nhẹ nhàng, không làm dập quả và cây.",
                "Trạm cảm biến ruộng: đo độ ẩm đất, nhiệt độ rồi gửi dữ liệu giúp nông dân quyết định tưới bao nhiêu nước.",
              ],
            },
            {
              type: "table",
              headers: ["Loại robot", "Nơi làm việc", "Nhiệm vụ điển hình"],
              rows: [
                [
                  "Tay robot công nghiệp",
                  "Dây chuyền nhà máy ô tô, điện tử",
                  "Hàn, sơn và lắp ráp linh kiện với độ chính xác cao",
                ],
                [
                  "AGV / AMR",
                  "Kho hàng và nhà máy lớn",
                  "Vận chuyển thùng hàng, kéo kệ tới đúng trạm làm việc",
                ],
                [
                  "Drone nông nghiệp",
                  "Trên đồng ruộng",
                  "Phun thuốc, gieo hạt và chụp ảnh giám sát cây trồng",
                ],
                [
                  "Robot phân loại",
                  "Trạm xử lý rác, trung tâm chuyển phát",
                  "Nhận diện từng món đồ và xếp vào đúng nhóm, đúng tuyến",
                ],
              ],
            },
            {
              type: "example",
              title: "Hành trình của một đơn hàng online",
              text: "Bạn bấm đặt hàng một chiếc áo: AMR kéo cả kệ hàng tới trạm đóng gói, tay robot dán nhãn, robot phân loại đọc địa chỉ rồi đẩy kiện vào đúng thùng đi miền Bắc hay miền Nam. Chỉ vài giờ sau kiện hàng đã lên xe tải - phần lớn công đoạn do robot đảm nhiệm, còn con người giám sát và xử lý các trường hợp đặc biệt.",
            },
            {
              type: "paragraph",
              text: "Điểm chung của robot công nghiệp: chúng đảm nhận phần việc lặp lại, nặng nhọc hoặc nguy hiểm, còn con người giữ vai trò giám sát, bảo trì và ra quyết định. Robot không thay thế con người mà đổi vai trò của con người sang những việc thông minh hơn.",
            },
            {
              type: "tip",
              text: "Nếu có dịp tham quan nhà máy hoặc xem phóng sự về kho hàng hiện đại, hãy đếm thử có bao nhiêu loại robot và mỗi loại đảm nhiệm việc gì - đó là bài kiểm tra nhỏ cho kiến thức của bạn.",
            },
          ],
        },
        {
          id: "l-cong-nghiep-2",
          title: "Nghề nghiệp và tương lai cùng robot",
          minutes: 7,
          blocks: [
            {
              type: "paragraph",
              text: "Càng nhiều robot xuất hiện, càng nhiều nghề nghiệp mới ra đời. Tin vui cho bạn: hầu hết những nghề này bắt đầu từ chính những điều bạn đang học trong khóa học robotics này.",
            },
            { type: "heading", text: "Bốn nghề phổ biến gắn với robot" },
            {
              type: "list",
              items: [
                "Vận hành robot: theo dõi robot làm việc, cài đặt lệnh hàng ngày và xử lý khi robot dừng bất thường.",
                "Lắp đặt và tích hợp: mang robot vào nhà xưởng, lắp lên dây chuyền, nối cảm biến và chỉnh cho toàn hệ thống chạy nhịp nhàng.",
                "Bảo trì và sửa chữa: kiểm tra định kỳ, thay linh kiện hao mòn, siết ốc và bôi trơn để robot luôn khỏe.",
                "Lập trình robot: viết và cải tiến chương trình giúp robot làm việc nhanh hơn, chính xác hơn.",
              ],
            },
            {
              type: "paragraph",
              text: "Nghề tích hợp là ví dụ thú vị: khi một nhà xưởng muốn thêm tay robot đóng gói, kỹ sư tích hợp chọn robot phù hợp, thiết kế giá đỡ, nối cảm biến và viết chương trình phối hợp với máy móc khác trên dây chuyền. Đây là nghề kết hợp cơ khí, điện tử và lập trình trong một con người.",
            },
            { type: "heading", text: "Kỹ năng nên rèn từ bây giờ" },
            {
              type: "list",
              items: [
                "STEM: toán và vật lý là ngôn ngữ để hiểu chuyển động, lực và điện.",
                "Lập trình: tiếp tục từ lập trình khối rồi chuyển dần sang Python khi sẵn sàng.",
                "Điện tử cơ bản: đọc sơ đồ mạch đơn giản, nối dây đúng cực và dùng đồng hồ đo điện.",
                "Tiếng Anh kỹ thuật: tài liệu hướng dẫn của robot phần lớn viết bằng tiếng Anh.",
              ],
            },
            { type: "heading", text: "Robot cộng tác - đồng nghiệp cùng bàn làm việc" },
            {
              type: "paragraph",
              text: "Thế hệ robot mới gọi là cobot (robot cộng tác) được thiết kế để làm việc ngay cạnh con người: cảm biến lực giúp cobot dừng ngay khi chạm vào người nên không cần lồng bảo vệ lớn như tay robot truyền thống. Cobot nhận phần việc lặp lại và nặng nhọc, còn con người đảm nhận phần cần sáng tạo, phán đoán và giao tiếp.",
            },
            {
              type: "example",
              title: "Chia việc như đồng nghiệp trong xưởng nhỏ",
              text: "Trong một xưởng gỗ nhỏ, cobot giữ chặt tấm ván và xoay đúng góc trong khi người thợ khoan và kiểm tra bề mặt. Chủ xưởng nói vui: cobot không tranh việc của ai, nó chỉ nhận những việc mà thợ nào cũng muốn nhường lại.",
            },
            {
              type: "paragraph",
              text: "Tương lai không phải robot thay con người, mà là người biết dùng robot sẽ làm được nhiều hơn. Hôm nay bạn đã nắm cảm biến, động cơ và logic lập trình - đó chính là hành trang đầu tiên cho nghề nghiệp của bạn mười, hai mươi năm nữa.",
            },
            {
              type: "tip",
              text: "Hãy tiếp tục luyện phần mô phỏng và tự đặt thử thách: đưa robot tới một ô bất kỳ, gom hết vật phẩm với ít lệnh nhất. Tư duy giải bài toán như vậy chính là kỹ năng nhà tuyển dụng tìm kiếm.",
            },
          ],
        },
      ],
      quiz: [
        {
          id: "q-cong-nghiep-1",
          text: "Robot nào thường được dùng để phun thuốc và giám sát đồng ruộng?",
          options: [
            "Tay robot công nghiệp",
            "AGV vận chuyển hàng trong kho",
            "Drone nông nghiệp",
            "Robot hút bụi trong nhà",
          ],
          correctIndex: 2,
          explanation:
            "Drone bay được trên ruộng, phun thuốc đều và chụp ảnh giám sát cây trồng. Tay robot làm việc trên dây chuyền nhà máy, còn AGV làm việc trong kho hàng.",
        },
        {
          id: "q-cong-nghiep-2",
          text: "Robot cộng tác (cobot) khác tay robot công nghiệp truyền thống ở điểm nào?",
          options: [
            "Chạy nhanh gấp mười lần",
            "Có cảm biến giúp dừng an toàn khi chạm vào người nên làm việc được ngay cạnh con người",
            "Không cần điện cũng chạy được",
            "Chỉ làm việc vào ban đêm",
          ],
          correctIndex: 1,
          explanation:
            "Cobot có cảm biến lực và cơ chế dừng an toàn nên có thể đứng làm việc bên cạnh con người mà không cần lồng bảo vệ. Phần việc lặp lại nhường cho robot, phần sáng tạo còn cho con người.",
        },
        {
          id: "q-cong-nghiep-3",
          text: "Theo bài học, những việc nào nên để robot đảm nhận?",
          options: [
            "Việc lặp đi lặp lại, nặng nhọc hoặc nguy hiểm",
            "Việc cần đồng cảm và thuyết phục khách hàng",
            "Việc đòi hỏi sáng tạo như thiết kế sản phẩm mới",
            "Việc ra quyết định đạo đức khó khăn",
          ],
          correctIndex: 0,
          explanation:
            "Robot làm tốt việc lặp lại, nặng và nguy hiểm như hàn thân xe hay chở kệ hàng. Những việc cần sáng tạo, đồng cảm và phán đoán vẫn là thế mạnh của con người.",
        },
      ],
    },
    {
      slug: "do-an-dau-tien",
      title: "Đồ án: Thiết kế robot đầu tiên",
      description:
        "Đã học đủ cảm biến, động cơ, lập trình và năng lượng - giờ là lúc tự tay tạo ra một chiếc robot thật. Đồ án cuối khóa này đi cùng bạn từ bản đặc tả, chọn linh kiện, lắp ráp cho tới kiểm thử, bảo trì và những bước tiếp theo.",
      icon: "wrench",
      color: "lime",
      order: 8,
      lessons: [
        {
          id: "l-do-an-1",
          title: "Lên ý tưởng và chọn linh kiện",
          minutes: 7,
          blocks: [
            {
              type: "paragraph",
              text: "Đồ án đầu tiên của bạn là xe robot né vật cản: xe tự đi về phía trước và tự rẽ khi gặp chướng ngại. Trước khi mở ví mua linh kiện, hãy làm đúng thứ tự bốn bước trong bài này để không mua thừa, mua thiếu hay mua sai.",
            },
            { type: "heading", text: "Bước 1: Viết bản đặc tả ngắn" },
            {
              type: "paragraph",
              text: "Bản đặc tả trả lời ba câu hỏi: robot phải làm nhiệm vụ gì, bị giới hạn bởi điều gì và có bao nhiêu tiền. Ví dụ: xe né vật cản chạy được trong phòng 20 mét vuông, hoàn thành trong hai tuần, ngân sách không quá 600.000 đ. Có đặc tả rõ ràng thì mọi quyết định sau đó đều có căn cứ thay vì theo cảm hứng.",
            },
            { type: "heading", text: "Bước 2: Chọn bộ não" },
            {
              type: "paragraph",
              text: "Bộ não của robot là vi điều khiển - chip máy tính nhỏ đọc tín hiệu cảm biến và điều khiển động cơ theo chương trình đã nạp. Người mới nên chọn bo mạch phổ biến, có nhiều tài liệu hướng dẫn và hỗ trợ cách lập trình đơn giản, thay vì chọn loại mạnh nhất hay rẻ nhất.",
            },
            { type: "heading", text: "Bước 3: Chọn cảm biến và cơ cấu chấp hành" },
            {
              type: "paragraph",
              text: "Nhiệm vụ trong đặc tả quyết định linh kiện: muốn né vật cản thì cần cảm biến khoảng cách, muốn chạy theo vạch thì cần cảm biến vạch đường, muốn gắp vật thì cần động cơ servo kèm tay gắp. Xe né vật cản của bạn chỉ cần một cảm biến siêu âm phía trước và hai động cơ DC cho hai bánh xe.",
            },
            { type: "heading", text: "Bước 4: Lập bảng linh kiện và ngân sách" },
            {
              type: "table",
              headers: ["Linh kiện", "Vai trò", "Giá tham khảo"],
              rows: [
                [
                  "Vi điều khiển (bo mạch điều khiển)",
                  "Bộ não đọc cảm biến và điều khiển động cơ",
                  "150.000 đ",
                ],
                [
                  "Khung gầm và bộ bánh xe",
                  "Thân máy nơi gắn mọi bộ phận khác",
                  "120.000 đ",
                ],
                [
                  "Hai động cơ DC kèm bánh",
                  "Tạo lực kéo để xe đi và rẽ",
                  "90.000 đ",
                ],
                [
                  "Driver động cơ",
                  "Khuếch đại tín hiệu nhỏ để điều khiển được động cơ",
                  "35.000 đ",
                ],
                [
                  "Cảm biến khoảng cách siêu âm",
                  "Phát hiện vật cản phía trước xe",
                  "45.000 đ",
                ],
                [
                  "Pin 4xAA kèm hộp pin",
                  "Cung cấp năng lượng cho toàn bộ xe",
                  "60.000 đ",
                ],
                [
                  "Dây điện và giắc cắm",
                  "Nối các bộ phận với nhau",
                  "30.000 đ",
                ],
              ],
            },
            {
              type: "paragraph",
              text: "Cộng dọc cột giá: 150 + 120 + 90 + 35 + 45 + 60 + 30 bằng 530, tức khoảng 530.000 đ - nằm gọn trong ngân sách 600.000 đ của đặc tả. Phần dư khoảng 70.000 đ là quỹ dự phòng cho lần linh kiện hỏng hoặc cần mua thêm dây.",
            },
            {
              type: "example",
              title: "Đọc bảng linh kiện như hóa đơn mua sắm",
              text: "Cách lập bảng giống khi bạn lên danh sách đồ dùng học tập đầu năm: ghi từng món, ghi giá rồi cộng lại trước khi đi mua. Luôn chừa khoảng 10-15% ngân sách dự phòng, vì hầu như đồ án nào cũng phải mua bổ sung ít nhất một lần.",
            },
            {
              type: "tip",
              text: "Nguyên tắc mua sắm của kỹ sư: mua theo đặc tả, không mua theo cảm hứng. Khi phân vân giữa hai loại linh kiện, hãy hỏi thầy cô hoặc câu lạc bộ robot gần bạn trước khi quyết định.",
            },
          ],
        },
        {
          id: "l-do-an-2",
          title: "Lắp ráp, lập trình và kiểm thử",
          minutes: 8,
          blocks: [
            {
              type: "paragraph",
              text: "Linh kiện đã đủ trên bàn, đến phần hồi hộp nhất: lắp ráp, nạp chương trình lần đầu và nhìn xe tự chạy. Làm chậm, làm đúng thứ tự sẽ tiết kiệm cho bạn nhiều giờ gỡ rối sau này.",
            },
            { type: "heading", text: "Thứ tự lắp ráp hợp lý" },
            {
              type: "list",
              items: [
                "Lắp khung gầm và bánh xe trước, vì mọi bộ phận khác đều đứng trên phần này.",
                "Gắn nguồn: hộp pin cùng công tắc, đo thử điện áp ra đúng mức.",
                "Gắn bộ não (vi điều khiển) ở vị trí dễ cắm rút dây và dễ nạp chương trình.",
                "Gắn cảm biến khoảng cách phía trước xe, đúng độ cao so với mặt sàn.",
                "Lắp động cơ và driver, nối dây từng động cơ rồi đánh dấu trái - phải.",
              ],
            },
            { type: "heading", text: "Nguyên tắc vàng: kiểm thử từng phần trước khi ghép" },
            {
              type: "paragraph",
              text: "Đừng chờ lắp xong toàn bộ mới bật nguồn. Vừa lắp xong một phần, hãy chạy thử riêng phần đó ngay. Khi có lỗi, bạn biết ngay lỗi nằm ở phần vừa lắp chứ không phải mò trong cả một chiếc xe hoàn chỉnh.",
            },
            {
              type: "list",
              items: [
                "Nguồn: đèn báo sáng và điện áp pin còn đủ?",
                "Động cơ: khi gửi lệnh, hai bánh có quay đúng hướng mong muốn?",
                "Cảm biến: số đo khoảng cách hợp lý và thay đổi khi đặt tay trước cảm biến?",
                "Dây nối: mọi giắc cắm chắc chắn, không lỏng khi xe rung?",
              ],
            },
            {
              type: "example",
              title: "Quy trình lập trình đầu tiên của xe né vật cản",
              text: "Nạp chương trình nháy đèn LED để xác nhận bo mạch còn sống; tiếp theo cho động cơ quay một giây mỗi hướng để kiểm driver; rồi hiện số đo khoảng cách lên màn hình để kiểm cảm biến. Khi cả ba phần đều tốt, ghép thành chương trình hoàn chỉnh: LẶP MÃI MÃI { NẾU khoảng cách < 20 cm THÌ quay phải; NGƯỢC LẠI THÌ TIẾN }.",
            },
            { type: "heading", text: "Kiểm thử trên sàn thử nghiệm" },
            {
              type: "paragraph",
              text: "Kiểm thử tổng thể nên diễn ra trên sàn nhà phẳng hoặc tấm bìa lớn, với vật cản đặt ở nhiều vị trí khác nhau. Chạy ít nhất năm lượt, ghi lại mỗi lần xe đâm hoặc rẽ sai rồi sửa từng lỗi một. Robot hoàn thiện là robot đã qua nhiều lần chạy thử, không phải robot chạy may mắn một lần.",
            },
            {
              type: "tip",
              text: "An toàn khi làm phần điện: luôn ngắt nguồn trước khi đổi dây. Nếu cần hàn, hãy làm việc ở nơi thoáng khí và có người lớn hoặc người có kinh nghiệm ngồi bên cạnh.",
            },
            { type: "heading", text: "Giữ robot luôn khỏe - thói quen bảo trì" },
            {
              type: "list",
              items: [
                "Siết ốc định kỳ vì xe rung làm ốc lỏng dần theo thời gian.",
                "Sạc pin đúng cách, không để pin cạn kiệt lâu ngày mới sạc lại.",
                "Vệ sinh cảm biến và bánh xe, vì bụi bám làm cảm biến đo sai và bánh xe trượt.",
                "Kiểm tra dây và giắc cắm trước mỗi lần chạy để xe không chết máy giữa chừng.",
              ],
            },
            {
              type: "paragraph",
              text: "Sau đồ án này, cánh cửa rộng mở: thêm cảm biến vạch để xe chạy theo đường vẽ sẵn, tham gia câu lạc bộ hoặc cuộc thi robot gần bạn, và học tiếp Python để viết chương trình phức tạp hơn. Kỹ sư giỏi nhất là người không ngừng bắt đầu đồ án mới.",
            },
            {
              type: "tip",
              text: "Mở một cuốn sổ nhật ký đồ án: mỗi lần xe gặp lỗi, ghi lại hiện tượng và nguyên nhân. Cuốn sổ đó sẽ trở thành tài liệu quý giá nhất trong những năm làm robot của bạn.",
            },
          ],
        },
      ],
      quiz: [
        {
          id: "q-do-an-1",
          text: "Việc đầu tiên nên làm khi bắt đầu một đồ án robot là gì?",
          options: [
            "Viết bản đặc tả ngắn: nhiệm vụ, giới hạn và ngân sách",
            "Mua thật nhiều linh kiện xịn để còn nâng cấp",
            "Trang trí vỏ robot cho thật đẹp",
            "Lập trình toàn bộ rồi mới nghĩ xem robot làm gì",
          ],
          correctIndex: 0,
          explanation:
            "Bản đặc tả trả lời ba câu hỏi làm gì, giới hạn gì và bao nhiêu tiền. Có đặc tả rõ ràng thì mọi lựa chọn linh kiện và lập trình sau đó đều có căn cứ.",
        },
        {
          id: "q-do-an-2",
          text: "Theo nguyên tắc kiểm thử từng phần, khi nào nên chạy thử động cơ?",
          options: [
            "Ngay sau khi lắp và nối xong phần động cơ",
            "Sau khi viết xong toàn bộ chương trình né vật cản",
            "Chỉ khi robot đã hoàn thiện và trang trí xong",
            "Đợi tới ngày thi hoặc ngày biểu diễn mới kiểm thử",
          ],
          correctIndex: 0,
          explanation:
            "Chạy thử ngay từng phần giúp xác định lỗi nằm ở phần vừa lắp. Chờ ghép xong toàn bộ mới kiểm thử thì có lỗi cũng rất khó tìm ra nguyên nhân.",
        },
        {
          id: "q-do-an-3",
          text: "Khi chạy thử, bánh trái quay ngược hướng so với mong đợi. Bạn nên làm gì trước tiên?",
          options: [
            "Kiểm tra lại cách nối dây động cơ và lệnh điều khiển trong chương trình",
            "Mua ngay một cặp động cơ mới",
            "Tháo pin vì chắc chắn xe đã hỏng hoàn toàn",
            "Bỏ qua vì xe vẫn chạy, hướng nào cũng được",
          ],
          correctIndex: 0,
          explanation:
            "Bánh quay ngược hướng thường do nối dây đổi cực hoặc lệnh trong chương trình viết sai chiều quay. Hãy kiểm tra hai chỗ này trước khi nghi ngờ phần cứng hỏng hẳn.",
        },
      ],
    },
];
