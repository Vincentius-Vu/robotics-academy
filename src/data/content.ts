// Nội dung học tiếng Việt cho RoboLab - học viện robotics tương tác cho người mới bắt đầu.
// Dữ liệu tuân thủ chặt chẽ các kiểu dữ liệu trong src/lib/types.ts.

import type { AcademyContent } from "@/lib/types";

export const academyContent: AcademyContent = {
  modules: [
    {
      slug: "robot-la-gi",
      title: "Robot là gì?",
      description:
        "Module mở đường cho hành trình robotics của bạn: robot là gì, ra đời từ đâu và vì sao chúng ngày càng phổ biến? Học xong module này, bạn sẽ nhận ra robot xuất hiện ở khắp nơi, từ nhà bếp cho tới nhà máy ô tô.",
      icon: "bot",
      color: "emerald",
      order: 1,
      lessons: [
        {
          id: "l-robot-la-gi-1",
          title: "Định nghĩa và lịch sử của robot",
          minutes: 6,
          blocks: [
            {
              type: "paragraph",
              text: "Hãy tưởng tượng có một người bạn máy biết lau nhà, giao đồ ăn và thậm chí lái xe thay bạn. Đó chính là robot - và câu chuyện của chúng bắt đầu từ lâu hơn bạn nghĩ nhiều.",
            },
            { type: "heading", text: "Robot là gì?" },
            {
              type: "paragraph",
              text: "Robot là cỗ máy có thể cảm nhận môi trường xung quanh, xử lý thông tin và tự thực hiện các hành động theo chương trình. Nói đơn giản, robot làm việc thay con người hoặc giúp con người làm việc dễ dàng hơn. Tuy nhiên, không phải cỗ máy nào cũng là robot: chiếc quạt điện chỉ quay đều theo một kiểu cố định, còn robot hút bụi biết tự di chuyển và đổi hướng khi gặp tường.",
            },
            {
              type: "list",
              items: [
                "Cảm biến: giống giác quan, giúp robot nhìn, nghe và cảm nhận môi trường xung quanh.",
                "Bộ điều khiển: giống bộ não, nơi chạy chương trình để xử lý thông tin và ra quyết định.",
                "Cơ cấu chấp hành: giống cơ bắp, thực hiện hành động như di chuyển, quay bánh xe hay gắp vật.",
              ],
            },
            { type: "heading", text: "Lịch sử ngắn gọn" },
            {
              type: "list",
              items: [
                "Năm 1921: từ “robot” lần đầu xuất hiện trong vở kịch của nhà viết kịch Séc Karel Capek, lấy từ tiếng Séc “robota” nghĩa là lao động nặng nhọc.",
                "Năm 1961: tay robot công nghiệp đầu tiên có tên Unimate được lắp vào nhà máy sản xuất ô tô ở Mỹ để xếp và hàn chi tiết xe.",
                "Từ thập niên 2000: robot bước vào ngôi nhà của mọi người với robot hút bụi tự động.",
                "Ngày nay: xe tự hành, drone giao hàng và tay robot thông minh làm việc cùng con người ở khắp mọi nơi.",
              ],
            },
            {
              type: "tip",
              text: "Ghi nhớ công thức: robot = cảm nhận + quyết định + hành động. Nếu một cỗ máy thiếu một trong ba phần này, nó chỉ là máy móc thông thường chứ chưa phải robot.",
            },
          ],
        },
        {
          id: "l-robot-la-gi-2",
          title: "Robot trong đời sống hằng ngày",
          minutes: 5,
          blocks: [
            {
              type: "paragraph",
              text: "Có thể bạn chưa từng để ý, nhưng robot đã làm việc quanh bạn mỗi ngày - có khi ngay trong chính ngôi nhà của bạn. Bài này sẽ điểm mặt những robot quen thuộc nhất.",
            },
            { type: "heading", text: "Những robot quen thuộc" },
            {
              type: "list",
              items: [
                "Robot hút bụi: tự bò quanh nhà, né đồ đạc và quay về trạm sạc khi pin yếu.",
                "Tay robot nhà máy: lắp ráp điện thoại, hàn thân xe ô tô với độ chính xác rất cao và làm việc suốt ngày đêm không mệt mỏi.",
                "Robot giao hàng: chở món ăn hoặc bưu kiện đi trên vỉa hè, né người đi bộ và gọi được thang máy ở một số tòa nhà.",
                "Drone (máy bay không người lái): phun thuốc trừ sâu trên ruộng, chụp ảnh đất đai và giao hàng nhẹ.",
                "Xe tự hành: ô tô có thể tự nhận biết làn đường, biển báo và vật cản để lái mà người ngồi trong xe không cần can thiệp.",
              ],
            },
            { type: "heading", text: "Vì sao robot ngày càng phổ biến?" },
            {
              type: "paragraph",
              text: "Robot làm tốt những việc lặp đi lặp lại, nguy hiểm hoặc cần độ chính xác cao. Ví dụ, hàn một mối nối trên thân xe hàng nghìn lần mỗi ngày vừa nhàm chán vừa nguy hiểm với con người, nhưng với tay robot thì đây là việc hoàn hảo. Khi robot gánh phần việc đó, con người có thời gian làm những việc cần sáng tạo và phán đoán.",
            },
            {
              type: "example",
              title: "Quan sát quanh bạn",
              text: "Lần tới đi siêu thị, đến bệnh viện hoặc xem phóng sự về kho hàng, hãy để ý robot hướng dẫn, máy tự trả tiền hay robot xếp dỡ hàng hóa. Thử tự hỏi về bất kỳ robot nào bạn gặp: nó cảm nhận môi trường bằng gì, nó quyết định như thế nào và nó hành động bằng bộ phận nào?",
            },
            {
              type: "tip",
              text: "Mẹo học tập: khi gặp bất kỳ robot nào, hãy trả lời ba câu hỏi - nó cảm nhận bằng gì, nó quyết định thế nào, nó hành động ra sao. Đây cũng chính là lộ trình của toàn bộ khóa học này.",
            },
          ],
        },
      ],
      quiz: [
        {
          id: "q-robot-la-gi-1",
          text: "Ba phần cốt lõi tạo nên một robot là gì?",
          options: [
            "Cảm biến, bộ điều khiển và cơ cấu chấp hành",
            "Bánh xe, pin và vỏ nhựa",
            "Màn hình, loa và bàn phím",
            "Wifi, ăng-ten và camera giải trí",
          ],
          correctIndex: 0,
          explanation:
            "Mọi robot đều cần cảm nhận môi trường (cảm biến), ra quyết định (bộ điều khiển) và hành động (cơ cấu chấp hành). Thiếu một trong ba phần thì đó chưa phải là robot.",
        },
        {
          id: "q-robot-la-gi-2",
          text: "Từ “robot” lần đầu xuất hiện ở đâu?",
          options: [
            "Trong một nhà máy ô tô ở Mỹ",
            "Trong một bộ phim khoa học viễn tưởng của Nhật",
            "Trong một vở kịch của nhà viết kịch Séc",
            "Trong sách giáo khoa vật lý của Pháp",
          ],
          correctIndex: 2,
          explanation:
            "Từ “robot” được nhà viết kịch Séc Karel Capek dùng lần đầu trong vở kịch năm 1921, lấy từ tiếng Séc “robota” nghĩa là lao động nặng nhọc.",
        },
        {
          id: "q-robot-la-gi-3",
          text: "Vì sao nhà máy thường dùng tay robot để hàn thân xe ô tô?",
          options: [
            "Vì tay robot rẻ hơn nhiều so với một chiếc máy khoan thông thường",
            "Vì việc lặp lại và cần độ chính xác cao rất phù hợp với robot",
            "Vì robot làm việc đẹp mắt hơn để khách tham quan ngắm nhìn",
            "Vì pháp luật cấm con người chạm vào kim loại nóng",
          ],
          correctIndex: 1,
          explanation:
            "Robot mạnh ở công việc lặp đi lặp lại, nguy hiểm hoặc đòi hỏi độ chính xác cao - hàn thân xe ô tô hàng nghìn lần mỗi ngày là ví dụ điển hình.",
        },
      ],
    },
    {
      slug: "cam-bien",
      title: "Cảm biến - giác quan của robot",
      description:
        "Trước khi di chuyển, robot phải “cảm nhận” được thế giới xung quanh. Module này giải thích cảm biến hoạt động ra sao và so sánh các loại cảm biến phổ biến nhất trên robot thực tế.",
      icon: "sensor",
      color: "amber",
      order: 2,
      lessons: [
        {
          id: "l-cam-bien-1",
          title: "Robot cảm nhận thế giới bằng cách nào?",
          minutes: 6,
          blocks: [
            {
              type: "paragraph",
              text: "Hãy nhắm mắt và thử đi ba bước trong phòng - bạn sẽ duỗi tay ra để dò đường. Robot cũng làm điều tương tự, chỉ khác là chúng dùng cảm biến thay cho đôi tay và đôi mắt của bạn.",
            },
            { type: "heading", text: "Cảm biến là gì?" },
            {
              type: "paragraph",
              text: "Cảm biến (tiếng Anh: sensor) là bộ phận biến thông tin từ thế giới thực - như khoảng cách, ánh sáng, nhiệt độ - thành tín hiệu điện mà bộ điều khiển đọc được. Robot không “biết” phía trước có bức tường cho đến khi cảm biến báo về một con số, ví dụ khoảng cách 15 cm. Từ con số đó, chương trình mới quyết định robot nên đi tiếp hay dừng lại.",
            },
            { type: "heading", text: "Robot hút bụi dùng cảm biến để làm gì?" },
            {
              type: "list",
              items: [
                "Đo khoảng cách với tường và đồ đạc để không đâm sầm vào.",
                "Nhận biết vách cầu thang để không rơi xuống.",
                "Dò tìm trạm sạc khi pin yếu.",
                "Đếm số vòng quay của bánh xe để ước lượng đã đi được bao xa và tránh quét trùng một chỗ.",
              ],
            },
            {
              type: "example",
              title: "Vòng lặp đầu vào - xử lý - đầu ra",
              text: "Hãy nghĩ về robot như một vòng làm việc lặp lại liên tục: cảm biến đo khoảng cách (đầu vào), chương trình so sánh con số đó với ngưỡng an toàn 20 cm (xử lý), rồi bánh xe quay hoặc dừng theo quyết định (đầu ra). Robot hút bụi thực hiện vòng này hàng chục lần mỗi giây.",
            },
            {
              type: "tip",
              text: "Không có cảm biến tốt, robot giỏi đến đâu cũng “mù đường”. Đó là lý do bài sau sẽ đi sâu vào từng loại cảm biến phổ biến và ưu, nhược điểm của chúng.",
            },
          ],
        },
        {
          id: "l-cam-bien-2",
          title: "Các loại cảm biến phổ biến",
          minutes: 7,
          blocks: [
            {
              type: "paragraph",
              text: "Robot hút bụi, drone và xe tự hành mỗi chiếc mang theo “bộ giác quan” khác nhau. Trong bài này, bạn sẽ gặp ba nhân vật xuất hiện nhiều nhất: cảm biến siêu âm, cảm biến hồng ngoại và camera.",
            },
            { type: "heading", text: "So sánh ba loại cảm biến thường gặp" },
            {
              type: "table",
              headers: ["Cảm biến", "Nguyên lý hoạt động", "Ưu điểm", "Hạn chế"],
              rows: [
                [
                  "Siêu âm",
                  "Phát sóng âm thanh tần số cao rồi đo thời gian sóng dội lại để tính khoảng cách",
                  "Rẻ, đo được cả vật trong suốt như kính hoặc cửa kính",
                  "Sai số lớn với vật mềm hấp thụ âm thanh; chùm sóng rộng nên khó xác định vị trí vật chính xác",
                ],
                [
                  "Hồng ngoại",
                  "Phát chùm ánh sáng hồng ngoại không nhìn thấy được và đo ánh sáng phản xạ lại",
                  "Rẻ, nhỏ gọn, phản hồi rất nhanh, thích hợp phát hiện vật ở khoảng cách gần",
                  "Dễ bị nhiễu khi gặp ánh nắng trực tiếp hoặc vật bề mặt tối màu hấp thụ ánh sáng",
                ],
                [
                  "Camera",
                  "Chụp ảnh môi trường rồi dùng phần mềm phân tích hình ảnh",
                  "Cung cấp nhiều chi tiết nhất: nhận biết được vạch kẻ đường, biển báo, khuôn mặt người",
                  "Cần bộ xử lý mạnh, giá thành cao hơn và làm việc kém khi thiếu sáng",
                ],
              ],
            },
            {
              type: "paragraph",
              text: "Robot giao hàng hiện đại thường dùng cả ba loại cùng lúc: camera để nhận biết làn đường và biển báo, cảm biến siêu âm để đo vật cản phía trước, cảm biến hồng ngoại để dừng chính xác trước vạch dừng. Việc kết hợp nhiều loại cảm biến giúp bù đắp hạn chế của từng loại - kỹ thuật này gọi là kết hợp cảm biến.",
            },
            { type: "heading", text: "Một số cảm biến khác bạn sẽ gặp dần" },
            {
              type: "list",
              items: [
                "Cảm biến va chạm: công tắc bật khi robot chạm phải vật gì đó, đơn giản nhưng rất tin cậy.",
                "Cảm biến vạch đường: nhận biết vạch đen trên nền sáng để xe chạy theo đường vẽ sẵn trong kho hoặc trên lớp học.",
                "Cảm biến đo khoảng cách bằng tia laze: chính xác hơn siêu âm, thường dùng trên xe tự hành.",
              ],
            },
            {
              type: "tip",
              text: "Cách chọn nhanh cho người mới: cần đo khoảng cách với chi phí thấp thì dùng siêu âm, cần phát hiện vật gần trong nhà thì dùng hồng ngoại, cần hiểu “bức tranh” xung quanh thì dùng camera.",
            },
          ],
        },
      ],
      quiz: [
        {
          id: "q-cam-bien-1",
          text: "Cảm biến làm nhiệm vụ gì trên robot?",
          options: [
            "Thực hiện hành động như quay bánh xe hay gắp vật",
            "Biến thông tin từ môi trường thành tín hiệu mà bộ điều khiển đọc được",
            "Lưu trữ điện để robot chạy được lâu hơn",
            "Tự động vẽ bản đồ của nhà máy sản xuất",
          ],
          correctIndex: 1,
          explanation:
            "Cảm biến là giác quan của robot: chúng đo khoảng cách, ánh sáng, nhiệt độ... rồi chuyển thành tín hiệu điện cho bộ điều khiển xử lý. Việc hành động là nhiệm vụ của cơ cấu chấp hành.",
        },
        {
          id: "q-cam-bien-2",
          text: "Bạn cần đo khoảng cách tới một tấm kính trong suốt với chi phí thấp. Nên chọn cảm biến nào?",
          options: [
            "Camera",
            "Cảm biến hồng ngoại",
            "Cảm biến siêu âm",
            "Cảm biến va chạm",
          ],
          correctIndex: 2,
          explanation:
            "Cảm biến siêu âm hoạt động bằng sóng âm nên đo được cả vật trong suốt như kính, trong khi hồng ngoại và camera gặp khó khăn với loại vật này.",
        },
        {
          id: "q-cam-bien-3",
          text: "Vì sao xe tự hành thường dùng camera kết hợp nhiều cảm biến khác thay vì chỉ dùng một cảm biến duy nhất?",
          options: [
            "Để xe trông hiện đại hơn khi quảng cáo",
            "Vì càng nhiều cảm biến thì xe càng chạy nhanh hơn",
            "Vì camera không đo được độ cao của xe",
            "Vì dùng nhiều loại cảm biến giúp bù đắp hạn chế của từng loại",
          ],
          correctIndex: 3,
          explanation:
            "Mỗi loại cảm biến có điểm yếu riêng: camera kém khi thiếu sáng, hồng ngoại nhiễu dưới nắng, siêu âm sai số với vật mềm. Kết hợp nhiều loại giúp dữ liệu đáng tin cậy hơn.",
        },
      ],
    },
    {
      slug: "co-chap-hanh",
      title: "Cơ cấu chấp hành và động cơ",
      description:
        "Robot muốn cử động thì cần “cơ bắp”. Bạn sẽ làm quen với cơ cấu chấp hành, so sánh ba loại động cơ phổ biến và tìm hiểu phần cơ khí giúp robot di chuyển mượt mà.",
      icon: "motor",
      color: "rose",
      order: 3,
      lessons: [
        {
          id: "l-co-chap-hanh-1",
          title: "Động cơ: DC, servo và stepper",
          minutes: 7,
          blocks: [
            {
              type: "paragraph",
              text: "Bạn bấm một nút để tay robot gắp một cây bút. Ngay lập tức, hàng loạt động cơ nhỏ quay, dừng và giữ chính xác từng góc. Bí quyết nằm ở việc chọn đúng loại động cơ cho từng việc.",
            },
            { type: "heading", text: "Cơ cấu chấp hành là gì?" },
            {
              type: "paragraph",
              text: "Cơ cấu chấp hành (tiếng Anh: actuator) là bộ phận biến tín hiệu điện thành chuyển động hoặc lực. Động cơ quay trục là loại phổ biến nhất, ngoài ra còn có càng hút nam châm, xi lanh khí nén và nhiều dạng khác. Với robot học tập và robot di động, ba loại động cơ dưới đây là quan trọng nhất.",
            },
            {
              type: "table",
              headers: ["Loại động cơ", "Đặc điểm", "Phù hợp nhất với"],
              rows: [
                [
                  "Động cơ DC",
                  "Quay tròn liên tục, tốc độ dễ điều chỉnh bằng điện áp, mạch điều khiển đơn giản",
                  "Bánh xe của robot di chuyển, quạt, bơm nước",
                ],
                [
                  "Động cơ servo",
                  "Quay đến đúng góc được yêu cầu rồi giữ nguyên vị trí nhờ cảm biến góc bên trong",
                  "Khớp của tay robot, bánh lái xe mô hình, cửa tự động",
                ],
                [
                  "Động cơ stepper",
                  "Xoay từng bước rất nhỏ và chính xác, đếm được chính xác số bước đã đi",
                  "Máy in, máy cắt, thiết bị cần đúng vị trí từng milimet",
                ],
              ],
            },
            {
              type: "example",
              title: "Chúng xuất hiện ở đâu?",
              text: "Tay robot nhà máy dùng động cơ servo ở mỗi khớp để gắp linh kiện đúng vị trí. Máy in của bạn chạy bằng động cơ stepper để đầu in đứng đúng từng dòng. Robot hút bụi dùng động cơ DC cho hai bánh xe vì chỉ cần quay liên tục với tốc độ phù hợp.",
            },
            {
              type: "paragraph",
              text: "Để điều khiển động cơ, bộ điều khiển không cấp điện trực tiếp cho động cơ mà đi qua mạch driver (mạch khuếch đại điều khiển), vì dòng điện động cơ cần lớn hơn rất nhiều so với dòng tín hiệu nhỏ của vi điều khiển - chip máy tính nhỏ làm bộ não robot. Hiểu điều này giúp bạn nối dây đúng cách và tránh làm hỏng bo mạch.",
            },
            {
              type: "tip",
              text: "Chọn động cơ bằng ba câu hỏi: cần quay liên tục hay đứng đúng góc? cần chính xác đến mức nào? chịu tải nặng bao nhiêu? Trả lời xong là biết nên dùng DC, servo hay stepper.",
            },
          ],
        },
        {
          id: "l-co-chap-hanh-2",
          title: "Bánh xe, khớp và phần cơ khí",
          minutes: 5,
          blocks: [
            {
              type: "paragraph",
              text: "Động cơ tốt mà gắn vào khung yếu, bánh xe lệch tâm thì robot vẫn chạy xiêu vẹo. Phần cơ khí chính là “hệ xương khớp” quyết định robot có đứng vững và di chuyển mượt mà hay không.",
            },
            { type: "heading", text: "Bánh xe và cách robot di chuyển" },
            {
              type: "list",
              items: [
                "Hai bánh dẫn động: hai bánh được động cơ quay, thêm bánh xe được (bánh xoay tự do) để giữ thăng bằng - kiểu phổ biến nhất trên robot học tập.",
                "Bốn bánh dẫn động: bám đường tốt hơn, thường thấy trên robot vượt địa hình.",
                "Khung xích: giống xe tăng, mỗi bên một dải xích cho lực bám lớn, dùng trên robot cứu hộ.",
              ],
            },
            {
              type: "paragraph",
              text: "Để rẽ, robot không cần vô-lăng như ô tô. Chương trình chỉ cần cho hai bánh quay lệch tốc độ: bánh trái quay nhanh hơn bánh phải thì robot rẽ phải, và nếu hai bánh quay ngược chiều nhau với tốc độ bằng nhau robot sẽ xoay tại chỗ. Cơ chế này gọi là điều khiển vi sai - bạn sẽ tự tay trải nghiệm trong phần mô phỏng của khóa học.",
            },
            {
              type: "example",
              title: "Khớp và tay gắp",
              text: "Khớp cho phép phần cơ khí xoay quanh một trục, giống khuỷu tay của bạn. Tay robot dùng nhiều khớp servo nối tiếp: khớp vai, khớp khuỷu, khớp cổ tay. Mỗi khớp nhận một lệnh góc quay riêng, phối hợp lại thành cử động gắp vật mượt mà như thấy trên tay robot nhà máy.",
            },
            {
              type: "tip",
              text: "Nguyên tắc thiết kế cho người mới: càng đơn giản càng tốt. Một robot hai bánh với trọng tâm thấp gần như luôn chạy ổn định hơn một robot nhiều bánh mà trọng lượng lệch nhau.",
            },
          ],
        },
      ],
      quiz: [
        {
          id: "q-co-chap-hanh-1",
          text: "Bạn muốn một khớp tay robot quay tới đúng 90 độ và giữ nguyên vị trí đó. Loại động cơ nào phù hợp nhất?",
          options: [
            "Động cơ servo",
            "Động cơ DC quay tự do",
            "Động cơ stepper",
            "Quạt điện mini",
          ],
          correctIndex: 0,
          explanation:
            "Động cơ servo có sẵn cảm biến góc bên trong nên quay đến đúng vị trí được yêu cầu và giữ nguyên, rất phù hợp cho các khớp của tay robot.",
        },
        {
          id: "q-co-chap-hanh-2",
          text: "Máy in có thể đặt đầu in đúng từng điểm nhỏ vì dùng loại động cơ nào?",
          options: [
            "Động cơ servo",
            "Động cơ DC quay tự do",
            "Quạt làm mát",
            "Động cơ stepper xoay từng bước chính xác",
          ],
          correctIndex: 3,
          explanation:
            "Động cơ stepper xoay từng bước rất nhỏ và đếm được chính xác số bước đã đi, nên đầu in luôn đứng đúng vị trí từng milimet.",
        },
        {
          id: "q-co-chap-hanh-3",
          text: "Robot hai bánh dẫn động sẽ rẽ phải như thế nào?",
          options: [
            "Cả hai bánh quay nhanh như nhau về phía trước",
            "Bánh phải quay nhanh hơn bánh trái",
            "Bánh trái quay nhanh hơn bánh phải",
            "Cả hai bánh dừng lại hoàn toàn",
          ],
          correctIndex: 2,
          explanation:
            "Khi bánh trái quay nhanh hơn bánh phải, robot bẻ về phía bánh quay chậm hơn, tức là rẽ phải. Nếu hai bánh quay ngược chiều nhau với tốc độ bằng nhau thì robot xoay tại chỗ.",
        },
      ],
    },
    {
      slug: "logic-dieu-khien",
      title: "Logic điều khiển và lập trình",
      description:
        "Phần cứng chỉ là thân xác, chương trình mới là linh hồn của robot. Module này dạy ba khối logic nền tảng và đưa bạn vào lập trình khối - cách viết chương trình robot thân thiện nhất cho người mới.",
      icon: "code",
      color: "violet",
      order: 4,
      lessons: [
        {
          id: "l-logic-dieu-khien-1",
          title: "Chuỗi lệnh, vòng lặp và điều kiện",
          minutes: 7,
          blocks: [
            {
              type: "paragraph",
              text: "Robot không thông minh một cách tự nhiên; nó chỉ làm chính xác từng lệnh bạn viết. Ba công cụ dưới đây chính là ngôn ngữ đầu tiên để bạn nói chuyện với robot.",
            },
            { type: "heading", text: "Chuỗi lệnh và vòng lặp" },
            {
              type: "paragraph",
              text: "Chuỗi lệnh là danh sách các bước được thực hiện lần lượt từ trên xuống. Với robot trong phần mô phỏng, mỗi lệnh là một hành động đơn giản như tiến một ô, quay trái hay quay phải; viết sai thứ tự thì robot đi sai đường. Vòng lặp giúp lặp lại một nhóm lệnh nhiều lần mà không cần viết lại: thay vì gõ TIẾN mười lần, bạn chỉ viết LẶP 10 LẦN { TIẾN }. Vòng lặp còn giúp giảm tổng số lệnh - rất có ích khi mức mô phỏng giới hạn số lệnh cho phép.",
            },
            {
              type: "example",
              title: "Vẽ hình vuông bằng vòng lặp",
              text: "LẶP 4 LẦN { TIẾN ; TIẾN ; TIẾN ; QUAY PHẢI } - robot đi ba ô rồi rẽ phải, lặp lại bốn lần là đi trọn một hình vuông và trở về điểm xuất phát. Nếu viết tay không dùng vòng lặp, bạn sẽ cần tới 16 lệnh riêng lẻ.",
            },
            { type: "heading", text: "Câu lệnh điều kiện NẾU - THÌ" },
            {
              type: "example",
              title: "Robot biết tự né vật cản",
              text: "Câu lệnh điều kiện cho robot chọn hành động tùy theo dữ liệu cảm biến đo được. Ví dụ: LẶP MÃI MÃI { TIẾN ; NẾU khoảng cách < 20 cm THÌ quay phải } - robot cứ tiến về phía trước; khi cảm biến báo có vật cản gần hơn 20 cm thì robot quay phải thay vì đâm thẳng vào. Có thể thêm nhánh NGƯỢC LẠI THÌ để xử lý trường hợp ngược lại.",
            },
            {
              type: "tip",
              text: "Ghi nhớ ba công cụ: chuỗi lệnh cho các bước cố định, vòng lặp cho việc lặp lại, câu lệnh điều kiện cho quyết định theo tình huống. Kết hợp cả ba là bạn đã viết được hầu hết chương trình robot cơ bản.",
            },
          ],
        },
        {
          id: "l-logic-dieu-khien-2",
          title: "Lập trình khối cho robot",
          minutes: 5,
          blocks: [
            {
              type: "paragraph",
              text: "Nhiều người mới học sợ lập trình vì sợ gõ sai chính tả hay quên dấu chấm phẩy. Lập trình khối sinh ra để xóa rào cản đó: bạn ghép các khối lệnh như xếp hình, và robot hiểu ngay.",
            },
            { type: "heading", text: "Lập trình khối là gì?" },
            {
              type: "paragraph",
              text: "Bộ lập trình khối (tiếng Anh: block programming) là cách lập trình bằng cách kéo thả và ghép các khối lệnh có sẵn thành một chuỗi. Mỗi khối là một lệnh như tiến 1 ô, quay trái 90 độ hay lặp lại 4 lần. Bạn khó có thể ghép sai cú pháp vì khối chỉ vừa khít vào vị trí hợp lệ - chưa cần nhớ một dòng chữ code nào.",
            },
            {
              type: "list",
              items: [
                "Không sợ lỗi chính tả: tên lệnh có sẵn trên khối, bạn không cần gõ gì cả.",
                "Thấy rõ thứ tự: các khối xếp dọc như tháp, đọc từ trên xuống là đọc lộ trình của robot.",
                "Học nhanh khái niệm: khối lặp và khối điều kiện tương tự vòng lặp và cấu trúc NẾU - THÌ đã học, chỉ khác là kéo thả thay vì viết chữ.",
              ],
            },
            {
              type: "example",
              title: "So sánh cùng một chương trình",
              text: "Dạng chữ: LẶP MÃI MÃI { TIẾN ; NẾU khoảng cách < 20 cm THÌ quay phải }. Dạng khối: khối lặp mãi mãi chứa khối tiến 1 ô và khối nếu khoảng cách < 20 thì quay phải. Cả hai làm việc y hệt nhau, chỉ cách diễn đạt khác nhau mà thôi.",
            },
            {
              type: "tip",
              text: "Hãy vào phần Mô phỏng của khóa học, dựng các khối tiến và quay theo bài học này rồi chạy thử - đó là khoảnh khắc bạn lần đầu lập trình robot thật sự.",
            },
          ],
        },
      ],
      quiz: [
        {
          id: "q-logic-dieu-khien-1",
          text: "Robot cần đi thẳng 10 ô liên tiếp. Cách viết lệnh nào hợp lý nhất?",
          options: [
            "Viết 10 lệnh TIẾN riêng biệt nối tiếp nhau",
            "Dùng câu lệnh điều kiện NẾU - THÌ",
            "Dùng vòng lặp LẶP 10 LẦN { TIẾN }",
            "Không thể làm được với số lệnh này",
          ],
          correctIndex: 2,
          explanation:
            "Vòng lặp giúp lặp lại cùng một lệnh mà không cần viết lại, nên chương trình ngắn gọn, dễ sửa và tiết kiệm số lệnh khi mức chơi giới hạn số lệnh cho phép.",
        },
        {
          id: "q-logic-dieu-khien-2",
          text: "Câu lệnh “NẾU khoảng cách < 20 cm THÌ quay phải” dùng để làm gì?",
          options: [
            "Bắt robot quay phải mọi lúc khi khởi động",
            "Cho robot quay phải khi cảm biến đo thấy vật cản gần hơn 20 cm",
            "Đo khoảng cách của tất cả vật cản quanh robot",
            "Tăng tốc độ robot lên gấp đôi",
          ],
          correctIndex: 1,
          explanation:
            "Câu lệnh điều kiện chỉ kích hoạt hành động khi điều kiện đúng, nghĩa là robot quay phải đúng lúc cảm biến báo vật cản ở gần hơn 20 cm.",
        },
        {
          id: "q-logic-dieu-khien-3",
          text: "Điểm mạnh lớn nhất của lập trình khối đối với người mới bắt đầu là gì?",
          options: [
            "Chạy nhanh hơn mọi phần cứng khác",
            "Robot tự viết chương trình thay bạn",
            "Không cần dùng pin",
            "Ghép lệnh bằng kéo thả nên không sợ lỗi cú pháp",
          ],
          correctIndex: 3,
          explanation:
            "Các khối chỉ vừa khít vào vị trí hợp lệ nên bạn không thể gõ sai chính tả hay quên dấu - tập trung hết vào logic của chương trình.",
        },
      ],
    },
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
  ],
  glossary: [
    {
      term: "Robot",
      definition:
        "Cỗ máy có thể cảm nhận môi trường, xử lý thông tin và tự thực hiện hành động theo chương trình, ví dụ robot hút bụi hay tay robot nhà máy.",
      category: "Khái niệm",
    },
    {
      term: "Thuật toán",
      definition:
        "Dãy các bước rõ ràng, thực hiện theo đúng thứ tự thì đạt được mục tiêu, ví dụ trình tự né vật cản của robot.",
      category: "Khái niệm",
    },
    {
      term: "Định vị",
      definition:
        "Khả năng robot xác định được vị trí hiện tại của mình trên bản đồ, ví dụ biết mình đang đứng ở ô nào trên bản đồ lưới.",
      category: "Khái niệm",
    },
    {
      term: "Độ chính xác",
      definition:
        "Mức độ robot thực hiện đúng yêu cầu, ví dụ khớp servo quay đúng 90 độ như lệnh thay vì lệch vài độ.",
      category: "Khái niệm",
    },
    {
      term: "Tự động hóa",
      definition:
        "Dùng máy móc và chương trình để làm việc thay con người mà không cần điều khiển tay từng bước, ví dụ dây chuyền lắp ráp ô tô.",
      category: "Khái niệm",
    },
    {
      term: "Vật cản",
      definition:
        "Bất kỳ vật thể nào chặn đường đi của robot, như tường, đồ đạc hay người đi ngang qua.",
      category: "Khái niệm",
    },
    {
      term: "Cảm biến",
      definition:
        "Bộ phận biến thông tin từ môi trường như khoảng cách, ánh sáng thành tín hiệu điện để robot đọc, giống giác quan của robot.",
      category: "Phần cứng",
    },
    {
      term: "Cơ cấu chấp hành",
      definition:
        "Bộ phận biến tín hiệu điện thành chuyển động hoặc lực, như động cơ quay bánh xe hay khớp gắp vật; giống cơ bắp của robot.",
      category: "Phần cứng",
    },
    {
      term: "Động cơ DC",
      definition:
        "Động cơ quay tròn liên tục với tốc độ dễ điều chỉnh bằng điện áp, thường dùng cho bánh xe của robot di chuyển.",
      category: "Phần cứng",
    },
    {
      term: "Động cơ servo",
      definition:
        "Động cơ quay đến đúng góc được yêu cầu rồi giữ nguyên vị trí nhờ cảm biến góc bên trong, thường dùng cho khớp tay robot.",
      category: "Phần cứng",
    },
    {
      term: "Động cơ stepper",
      definition:
        "Động cơ xoay từng bước rất nhỏ và chính xác, đếm được số bước đã đi, dùng trong máy in và máy cắt.",
      category: "Phần cứng",
    },
    {
      term: "Vi điều khiển",
      definition:
        "Chip máy tính nhỏ làm bộ não robot, đọc tín hiệu cảm biến và điều khiển động cơ theo chương trình đã nạp.",
      category: "Phần cứng",
    },
    {
      term: "Đèn LED",
      definition:
        "Đèn nhỏ phát sáng khi có điện chạy qua, dùng để báo hiệu trạng thái robot, ví dụ sáng lên khi bật nguồn.",
      category: "Phần cứng",
    },
    {
      term: "Giắc cắm",
      definition:
        "Đầu nối dây cho phép cắm rút nhanh giữa bo mạch, cảm biến và động cơ mà không cần hàn.",
      category: "Phần cứng",
    },
    {
      term: "Bộ lập trình khối",
      definition:
        "Công cụ lập trình bằng cách kéo thả và ghép các khối lệnh có sẵn như xếp hình, không cần gõ chữ, rất phù hợp cho người mới.",
      category: "Lập trình",
    },
    {
      term: "Vòng lặp",
      definition:
        "Cấu trúc lệnh cho phép lặp lại một nhóm lệnh nhiều lần, ví dụ LẶP 10 LẦN { TIẾN } thay vì viết mười lệnh tiến riêng biệt.",
      category: "Lập trình",
    },
    {
      term: "Câu lệnh điều kiện",
      definition:
        "Cấu trúc NẾU - THÌ cho robot chọn hành động theo tình huống, ví dụ NẾU khoảng cách < 20 cm THÌ quay phải.",
      category: "Lập trình",
    },
    {
      term: "Mô phỏng",
      definition:
        "Chạy thử chương trình robot ngay trên máy tính trong môi trường giả lập an toàn, trước khi chạy trên robot thật.",
      category: "Vận hành",
    },
  ],
  simLevels: [
    {
      id: "level-1",
      name: "Làm quen chuyển động",
      mission:
        "Robot xuất phát ở ô góc dưới bên trái, hướng về phía bắc, và cờ cắm ở ô góc trên bên trái. Hãy lập trình cho robot đi thẳng tới cờ để hoàn thành nhiệm vụ đầu tiên.",
      hint: "Robot chỉ cần đi thẳng về phía bắc.",
      gridSize: 4,
      start: { x: 0, y: 3, dir: "north" },
      goalCell: { x: 0, y: 0 },
      walls: [],
      maxCommands: 6,
    },
    {
      id: "level-2",
      name: "Rẽ phải lần đầu",
      mission:
        "Lần này cờ nằm ở ô góc trên bên phải, cách đó ba cột. Hãy kết hợp lệnh tiến và lệnh quay phải để đưa robot đến đúng ô có cờ.",
      hint: "Đi thẳng tới hàng trên cùng rồi quay phải và tiến tiếp ba ô.",
      gridSize: 4,
      start: { x: 0, y: 3, dir: "north" },
      goalCell: { x: 3, y: 0 },
      walls: [],
      maxCommands: 8,
    },
    {
      id: "level-3",
      name: "Vượt chướng ngại",
      mission:
        "Một bức tường cao chắn ngang giữa bản đồ, chặn hết đường đi thẳng. Hãy giúp robot vòng qua chướng ngại vật để chạm cờ ở ô góc trên bên phải.",
      hint: "Bám theo cột ngoài cùng bên trái rồi băng qua hàng trên cùng.",
      gridSize: 5,
      start: { x: 0, y: 4, dir: "north" },
      goalCell: { x: 4, y: 0 },
      walls: [{ x: 2, y: 4 }, { x: 2, y: 3 }, { x: 2, y: 2 }],
      maxCommands: 12,
    },
    {
      id: "level-4",
      name: "Khu vực phân mảnh",
      mission:
        "Hai bức tường chia bản đồ thành những dải song song trông khá rối mắt, nhưng cờ lại nằm ngay ở hàng dưới cùng. Hãy tìm đường ngắn nhất đưa robot tới cờ.",
      hint: "Hàng dưới cùng hoàn toàn trống trải - hãy quay phải và đi ngang.",
      gridSize: 5,
      start: { x: 0, y: 4, dir: "north" },
      goalCell: { x: 4, y: 4 },
      walls: [
        { x: 1, y: 3 },
        { x: 2, y: 3 },
        { x: 3, y: 3 },
        { x: 1, y: 1 },
        { x: 2, y: 1 },
        { x: 3, y: 1 },
      ],
      maxCommands: 8,
    },
    {
      id: "level-5",
      name: "Mê cung chữ U",
      mission:
        "Những bức tường xếp thành hai dải song song tạo thành mê cung chữ U khiến robot không thể đi thẳng tới đích. Hãy dẫn robot len qua các khe hẹp và chạm cờ ở ô góc trên bên phải.",
      hint: "Đi hết cột trái, rẽ phải ở đỉnh, rồi băng qua hàng trên cùng.",
      gridSize: 6,
      start: { x: 0, y: 5, dir: "north" },
      goalCell: { x: 5, y: 0 },
      walls: [
        { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 },
        { x: 1, y: 4 },
        { x: 3, y: 3 },
        { x: 3, y: 4 },
        { x: 3, y: 5 },
      ],
      maxCommands: 14,
    },
  ],
};
