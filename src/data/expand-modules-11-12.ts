// Mở rộng chương trình học RoboLab: module 11-12 (bản nâng cấp 2025).
// Dữ liệu tuân thủ chặt chẽ các kiểu dữ liệu trong src/lib/types.ts.

import type { ModuleData } from "@/lib/types";

export const modulesAiGiaoTiep: ModuleData[] = [
  {
    slug: "ai-va-hoc-may",
    title: "AI và học máy cho robot",
    description:
      "Robot bước qua ngưỡng “làm theo luật viết sẵn” sang “tự rút ra kinh nghiệm” - và vì sao điều đó thay đổi mọi thứ. Bạn sẽ làm quen với ba kiểu học của máy, thăm bên trong mạng neuron và hiểu vì sao robot thông minh nhất vẫn cần lớp an toàn không bao giờ được bỏ.",
    icon: "brain",
    color: "red",
    order: 11,
    lessons: [
      {
        id: "l-ai-1",
        title: "Robot thông minh khác gì robot thường?",
        minutes: 6,
        blocks: [
          {
            type: "paragraph",
            text: "Hai robot cùng bò quanh nhà, cùng né chân ghế - nhưng một chiếc chỉ làm đúng những gì người lập trình viết sẵn, còn chiếc kia tự rút kinh nghiệm sau mỗi va chạm. Bài này chỉ cho bạn đường ranh giới mỏng manh ấy nằm ở đâu, và vì sao nó thay đổi mọi thứ.",
          },
          { type: "heading", text: "Robot thường: mọi tình huống đều theo luật viết sẵn" },
          {
            type: "paragraph",
            text: "Robot thường sống theo luật cứng (hard rules): với mỗi tình huống, lập trình viên phải đoán trước và viết sẵn câu trả lời - gặp tường thì quay trái, pin yếu thì về trạm sạc. Nó không cần hiểu tại sao, chỉ cần làm đúng lệnh. Robot có AI (trí tuệ nhân tạo - Artificial Intelligence) đi con đường ngược lại: người ta không viết sẵn luật, mà đưa cho robot nhiều dữ liệu để nó tự rút ra quy tắc.",
          },
          {
            type: "example",
            title: "Phân loại táo và cam: hai con đường",
            text: "Đường luật cứng: lập trình viên viết “trái màu cam là cam” - và quy tắc sụp đổ ngay khi gặp một quả táo xanh. Đường học máy: cho robot xem 1000 tấm ảnh đã dán nhãn “táo” hoặc “cam”, nó tự nhận ra dấu hiệu thật sự quan trọng là hình dáng, bề mặt vỏ, cuống và lá - chứ không chỉ riêng màu sắc. Từ đó, táo xanh lẫn cam vàng đều được xếp đúng chỗ.",
          },
          { type: "heading", text: "Khi nào luật cứng vẫn đủ dùng?" },
          {
            type: "list",
            items: [
              "Đủ dùng: đèn giao thông chỉ cần đếm giờ rồi đổi màu, thang máy chỉ cần vài nút và trình tự tầng cố định - ít tình huống, liệt kê hết được.",
              "Không đủ: robot dọn nhà, xe tự hành, tay robot gắp hàng lộn xộn - môi trường đổi từng phút, không ai liệt kê nổi mọi tình huống.",
              "Nguyên tắc chung: càng ít tình huống càng nên dùng luật cứng, càng phức tạp càng cần AI.",
            ],
          },
          {
            type: "paragraph",
            text: "Một điều cần nói thẳng ngay từ đầu: AI hiện nay là AI hẹp (narrow AI) - giỏi một việc nhất định như nhận diện vật cản hay chơi cờ, chứ chưa có robot nào hiểu mọi thứ như con người. Chatbot viết văn hay vẫn có thể bối rối trước một tình huống vật lý đơn giản ngoài đời.",
          },
          {
            type: "tip",
            text: "AI không phải ma thuật: nó chỉ là toán học + dữ liệu + máy tính đủ nhanh. Trong đó không có phép màu nào - chỉ có phép tính được lặp lại rất nhiều lần.",
          },
          {
            type: "paragraph",
            text: "Vậy robot “học” cụ thể ra sao, học từ đâu và ai chấm bài cho nó? Bài sau đi vào quy trình dạy robot từng bước - đúng như cách bạn dạy em học bảng cửu chương.",
          },
        ],
      },
      {
        id: "l-ai-2",
        title: "Dạy robot bằng học máy",
        minutes: 7,
        blocks: [
          {
            type: "paragraph",
            text: "Bạn từng dạy em học bảng cửu chương: đưa ví dụ, kiểm tra, sửa sai cho đến khi thuộc. Dạy robot cũng y như vậy - chỉ khác là “em nhỏ” này cần hàng nghìn ví dụ và không bao giờ kêu mệt.",
          },
          { type: "heading", text: "Quy trình ba bước của học máy" },
          {
            type: "list",
            items: [
              "Bước 1 - thu thập dữ liệu có nhãn: gom hàng nghìn ví dụ, mỗi ví dụ dán sẵn đáp án đúng (ảnh quả táo kèm nhãn “táo”).",
              "Bước 2 - huấn luyện mô hình (model): máy tính tự chỉnh các con số bên trong để đưa ra đáp án đúng trên lượng dữ liệu này.",
              "Bước 3 - kiểm tra trên dữ liệu chưa từng thấy: cho “thi” trên một phần dữ liệu giấu riêng, gọi là tập kiểm tra (test set), để xem nó học thật hay học vẹt.",
            ],
          },
          {
            type: "paragraph",
            text: "Tập kiểm tra quan trọng như đề thi thật: nếu chỉ chấm điểm trên chính những ví dụ đã học, robot có thể chỉ “nhớ thuộc lòng” mà không hiểu gì. Điểm số trên dữ liệu chưa từng thấy mới là thước đo thật của việc học.",
          },
          { type: "heading", text: "Ba kiểu học chính" },
          {
            type: "list",
            items: [
              "Học có giám sát (supervised learning): học từ ví dụ có nhãn - như làm bài tập có sẵn đáp án để đối chiếu.",
              "Học không giám sát (unsupervised learning): không có nhãn, tự tìm ra các nhóm tương tự nhau - như tự gấp riêng đống quần màu sáng, đống quần màu tối mà không ai dạy trước.",
              "Học tăng cường (reinforcement learning): thử - sai - nhận thưởng hoặc phạt - như huấn luyện chó: làm đúng được snack, làm sai mất điểm.",
            ],
          },
          {
            type: "example",
            title: "Robot né vật cản học bằng học tăng cường",
            text: "Robot bắt đầu chạy loạn xạ trong phần mềm mô phỏng: đâm tường bị trừ điểm, né được cộng điểm, càng chạy càng ít va chạm. Sau hàng vạn vòng chạy thử, nó tự rút ra cách né mà chưa từng có ai viết sẵn. Chỉ khi đã “giỏi” trong mô phỏng, kinh nghiệm mới được chuyển sang robot thật - con đường này gọi là sim-to-real: luyện trong phần mềm cho nhanh, rẻ và an toàn, rồi mới thả ra đời thực.",
          },
          {
            type: "tip",
            text: "Dữ liệu bẩn thì mô hình ngu - “garbage in, garbage out”. Ảnh chụp thiếu sáng, nhãn dán sai, ví dụ lệch lạc: mọi lỗi đó đều được robot học lại một cách rất tận tụy.",
          },
          {
            type: "paragraph",
            text: "Đằng sau chuyện học đó là một cấu trúc lấy cảm hứng từ bộ não người: mạng neuron. Bài sau mở “nắp máy” ra để nhìn xem bên trong bộ não robot có gì.",
          },
        ],
      },
      {
        id: "l-ai-3",
        title: "Mạng neuron và robot hiện đại",
        minutes: 7,
        blocks: [
          {
            type: "paragraph",
            text: "Nghe đến “mạng neuron” nhiều người tưởng đến phim khoa học viễn tưởng, nhưng bản chất của nó dễ hiểu hơn bạn nghĩ - và nó chính là thứ giúp xe tự hành nhìn đường, drone né chim và robot hiểu được câu nói của bạn.",
          },
          { type: "heading", text: "Neuron nhân tạo: một nút tính nhỏ" },
          {
            type: "paragraph",
            text: "Neuron nhân tạo (artificial neuron) là một nút tính nhỏ: nhận tín hiệu vào, nhân với trọng số (weight) thể hiện mức quan trọng, cộng kết quả lại và nếu vượt ngưỡng thì “kích hoạt” - gửi tín hiệu ra ngoài. Hàng nghìn nút như vậy xếp thành từng lớp nối tiếp nhau tạo thành mạng neuron (neural network): lớp đầu nhận điểm ảnh, lớp giữa ghép thành viền và góc, lớp cuối ra phán quyết “đây là người”. Cái hay nằm ở trọng số: học chính là quá trình tự chỉnh hàng triệu con số này.",
          },
          { type: "heading", text: "Robot nhìn thế giới bằng mạng tích chập" },
          {
            type: "paragraph",
            text: "Mạng nhìn ảnh thường dùng kiến trúc tích chập (CNN - Convolutional Neural Network): các lớp đầu phát hiện góc, viền đơn giản; lớp giữa ghép thành bánh xe, gương mặt; lớp cuối cùng ghép thành “đây là xe hơi” hay “đây là biển số”. Robot tự hành là khách hàng nặng nhất của CNN: mỗi giây nó phải đọc làn đường, người đi bộ và đèn giao thông từ hàng triệu điểm ảnh.",
          },
          {
            type: "paragraph",
            text: "Robot hiện đại còn kết hợp mô hình ngôn ngữ lớn (LLM - Large Language Model). Bạn gõ “mang ly nước đến bàn số 3” - mô hình tự tách câu thành chuỗi việc nhỏ: quay về điểm lấy ly, định vị bàn số 3, né người trên đường đi, đặt ly xuống nhẹ nhàng. Người chỉ cần nói kết quả mong muốn, robot tự lo phần “làm thế nào”.",
          },
          {
            type: "table",
            headers: ["Khía cạnh", "Robot thường (luật cứng)", "Robot có AI"],
            rows: [
              ["Cách ra quyết định", "Theo luật lập trình viên viết sẵn cho từng tình huống", "Tự rút quy tắc từ dữ liệu đã học"],
              ["Tình huống mới lạ", "Dễ bối rối hoặc đứng im vì chưa có luật", "Thường xử lý được tương tự các ví dụ đã gặp"],
              ["Cách cải thiện", "Sửa từng dòng code", "Thêm dữ liệu rồi huấn luyện lại"],
              ["Độ an toàn", "Dễ đoán vì đường đi cố định", "Có thể nhầm bất ngờ - cần lớp an toàn"],
              ["Ví dụ tiêu biểu", "Đèn giao thông, thang máy", "Xe tự hành, robot phân loại rác"],
            ],
          },
          {
            type: "paragraph",
            text: "AI cũng có thể nhầm lạ thường: dán một sticker nhỏ lên biển stop, xe tự hành có thể nhận nhầm thành biển hạn tốc; sticker in hình con mèo đủ đánh lừa cả hệ thống nhận diện. Vì robot mang theo những cú nhầm như vậy ra đời thực, mọi robot AI đều cần lớp an toàn cứng không phụ thuộc vào AI: giới hạn tốc độ tối đa, vùng cấm tuyệt đối không lấn vào, và nút dừng khẩn cấp (e-stop) mà con người luôn nắm trong tay.",
          },
          {
            type: "tip",
            text: "Bắt đầu nhỏ: một dự án camera phân biệt hai màu đỏ/xanh trên dòng robot của bạn đã là bài học AI đầu tiên hoàn hảo - đủ đơn giản để làm xong trong buổi chiều, đủ thật để bạn hiểu học máy là gì.",
          },
          {
            type: "paragraph",
            text: "Robot đã biết tự học và tự nhìn. Nhưng một robot giỏi vẫn làm được nhiều hơn khi biết “nói chuyện” với đồng loại và nghe lệnh từ xa - đó là chủ đề của module tiếp theo: sóng vô tuyến, Wifi, Bluetooth và đội robot.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-ai-1",
        text: "Khác biệt cốt lõi giữa robot thường và robot có AI là gì?",
        options: [
          "Robot thường làm theo luật người lập trình viết sẵn, robot có AI tự rút quy tắc từ dữ liệu",
          "Robot thường chạy bằng pin, robot AI chạy bằng năng lượng mặt trời",
          "Robot thường có bánh xe, robot AI luôn biết bay",
          "Robot AI luôn chính xác tuyệt đối trong mọi tình huống mới lạ",
        ],
        correctIndex: 0,
        explanation:
          "Robot thường cần lập trình viên đoán trước và viết luật cho từng tình huống; robot có AI tự rút quy tắc từ dữ liệu. Tuy nhiên AI vẫn có thể nhầm, nên không có gì là chính xác tuyệt đối.",
      },
      {
        id: "q-ai-2",
        text: "Học tăng cường (reinforcement learning) học từ cái gì?",
        options: [
          "Hàng nghìn ví dụ có dán nhãn sẵn bởi con người",
          "Điểm thưởng và điểm phạt qua từng lần thử",
          "Việc tự chia dữ liệu thành nhóm tương tự mà không có nhãn",
          "Việc sao chép nguyên chương trình của một robot khác",
        ],
        correctIndex: 1,
        explanation:
          "Học tăng cường cho robot thử - sai - rồi nhận thưởng khi làm đúng, bị phạt khi làm sai. Robot né vật cản bị trừ điểm mỗi lần đâm tường là ví dụ điển hình.",
      },
      {
        id: "q-ai-3",
        text: "Vì sao cần kiểm tra mô hình trên dữ liệu chưa từng thấy (tập kiểm tra)?",
        options: [
          "Để mô hình học thuộc lòng thêm nhiều ví dụ mới hơn nữa",
          "Để đo tốc độ chạy của robot trên quãng đường dài",
          "Để biết mô hình thật sự hiểu quy tắc thay vì chỉ học vẹt dữ liệu cũ",
          "Để tiết kiệm lượng dữ liệu phải thu thập ban đầu",
        ],
        correctIndex: 2,
        explanation:
          "Điểm trên tập kiểm tra giống điểm thi với đề chưa từng gặp: nếu cao, mô hình thật sự khái quát được quy tắc; nếu thấp, nó chỉ “nhớ thuộc lòng” dữ liệu huấn luyện.",
      },
      {
        id: "q-ai-4",
        text: "Khi AI trên robot nhận nhầm tình huống nguy hiểm, lớp an toàn có nhiệm vụ gì?",
        options: [
          "Tự huấn luyện lại mô hình ngay tại chỗ trong vài giây",
          "Gửi dữ liệu lên đám mây để phân tích lỗi sau này",
          "Thay cảm biến hỏng bằng cảm biến mới chính xác hơn",
          "Chặn hậu quả trước khi xảy ra: giới hạn tốc độ, vùng cấm, nút dừng khẩn cấp",
        ],
        correctIndex: 3,
        explanation:
          "Lớp an toàn là phần cứng và luật cứng không phụ thuộc vào AI: giới hạn tốc độ tối đa, vùng cấm tuyệt đối và nút dừng khẩn cấp luôn nằm trong tay con người.",
      },
    ],
  },
  {
    slug: "giao-tiep-va-dieu-khien",
    title: "Giao tiếp và điều khiển từ xa",
    description:
      "Robot không sống đơn lẻ - chúng “nói chuyện” bằng sóng vô tuyến, nghe lệnh từ xa qua Wifi và Bluetooth, và khi đông đảo thì làm việc như một đội thật thụ. Học xong module này, bạn sẽ hiểu mạng không dây, nguyên tắc điều khiển an toàn và sức mạnh của bầy robot.",
    icon: "radio",
    color: "pink",
    order: 12,
    lessons: [
      {
        id: "l-giao-tiep-1",
        title: "Robot “nói chuyện” bằng sóng vô tuyến",
        minutes: 6,
        blocks: [
          {
            type: "paragraph",
            text: "Hai robot ở hai đầu kho hàng muốn bàn nhau đi đường nào. Không ai “lời” được với ai nếu thiếu sóng vô tuyến - thứ giọng nói vô hình mà mọi thiết bị không dây quanh bạn đang dùng mỗi ngày. Bài này giải mã thứ giọng nói ấy.",
          },
          { type: "heading", text: "Từ đường dây đến sóng vô tuyến" },
          {
            type: "paragraph",
            text: "Bên trong một robot, cảm biến báo cho bộ điều khiển, bộ điều khiển ra lệnh cho động cơ - các khối này nối với nhau bằng đường dây. Nhưng khi cần trao đổi với thiết bị ở xa, dây không thể vắt qua cả kho hàng: khi đó người ta dùng vô tuyến (radio) - sóng điện từ mang tin theo một tần số (frequency) nhất định. Đài phát (transmitter) bắn sóng ra, đài thu (receiver) bắt sóng về và giải mã. Bộ tần số dùng chung giữa hai bên gọi là một kênh (channel).",
          },
          {
            type: "paragraph",
            text: "Nếu hai robot cùng dùng một kênh thì “xen lời” nhau - sóng chồng lên sóng, thông tin dìm nhau thành tiếng ồn. Đó là nghẽn kênh: như ba người cùng nói to trong một phòng, chẳng ai nghe ai. Chưa hết, sóng còn gặp nhiễu (noise) từ máy móc, tường dày hay lò vi sóng - làm gói tin hỏng, chữ nhận về bị thiếu một đoạn.",
          },
          { type: "heading", text: "Giao thức: bộ quy tắc nói chuyện" },
          {
            type: "list",
            items: [
              "Chào hỏi đúng chuẩn: hai bên nhất trí “tôi phát - bạn thu” theo cùng một cách, không ai nói quá nhanh kẻ cho nhau không kịp hiểu.",
              "Đánh số mỗi gói tin: nếu gói số 3 chưa tới, người nhận biết ngay có thứ bị sót.",
              "Kiểm tra đủ-và-thiếu: kèm theo gói một con số kiểm tra, nếu đến nơi tính lại không khớp thì gói hỏng.",
              "Gửi lại gói mất: bên nhận nhắc “cho tôi lại gói số 3” - như bạn nhắc lại câu vừa bị gió “nuốt” mất.",
            ],
          },
          {
            type: "example",
            title: "Drone 2.4 GHz và robot nhà",
            text: "Tay điều khiển drone gần như đều phát lệnh trên băng 2.4 GHz - băng dành cho thiết bị dân dụng, không cần xin phép phức tạp. Robot nhà thì thường dùng Wifi, chung một mạng với router: bạn điều khiển từ điện thoại, robot đẩy ảnh camera ngược về. Nhưng cả hai vẫn phải cùng theo một giao thức - nếu mỗi hãng nói một kiểu thì chẳng ai hiểu ai.",
          },
          {
            type: "tip",
            text: "Sóng bận thì đổi kênh - y như nhóm họp thấy phòng ồn quá thì dọn sang phòng khác. Router và nhiều thiết bị đều có thể đổi kênh; đó cũng là lý do khi nhà bạn có quá nhiều thiết bị, mạng chậm hẳn đi.",
          },
          {
            type: "paragraph",
            text: "Giờ bạn đã biết robot “nói” được với nhau qua sóng. Bài sau đi vào hai con đường phổ biến nhất để bạn điều khiển robot từ xa bằng chính chiếc điện thoại của mình: Wifi và Bluetooth.",
          },
        ],
      },
      {
        id: "l-giao-tiep-2",
        title: "Điều khiển robot từ xa qua Wifi và Bluetooth",
        minutes: 7,
        blocks: [
          {
            type: "paragraph",
            text: "Chiếc điều khiển nằm trong tay bạn, chiếc xe robot chạy ngoài kia - giữa hai thứ cách nhau vài chục mét là một cuộc trò chuyện không dây diễn ra hàng chục lần mỗi giây. Bài này giúp bạn chọn đúng “ngôn ngữ” cho cuộc trò chuyện đó.",
          },
          { type: "heading", text: "Bluetooth và Wifi: chia việc như thế nào?" },
          {
            type: "paragraph",
            text: "Bluetooth gần (vài chục mét), tiết kiệm pin và chỉ cần lượng dữ liệu nhỏ - hợp với tay cầm điều khiển gửi lệnh ngắn. Wifi xa hơn, nhanh và xởi nhiều dữ liệu - hợp để truyền ảnh và video. Cả hai đều dùng sóng vô tuyến nhưng được thiết kế để ưu tiên khác nhau, nên chọn đúng cái nào quyết định pin robot sống được bao lâu.",
          },
          {
            type: "table",
            headers: ["Tiêu chí", "Bluetooth", "Wifi"],
            rows: [
              ["Tầm xa", "Vài chục mét", "Hàng chục mét, có thể xa hơn qua router"],
              ["Tốc độ", "Vừa - đủ gửi lệnh ngắn", "Nhanh - truyền được ảnh và video"],
              ["Tiêu hao pin", "Rất tiết kiệm", "Tốn pin hơn nhiều"],
              ["Công đoạn điển hình", "Tay cầm điều khiển xe robot, tai nghe", "Robot nhà có camera, robot đẩy ảnh về điện thoại"],
            ],
          },
          {
            type: "example",
            title: "Điều khiển xe robot bằng điện thoại qua Wifi",
            text: "Bạn mở app trên điện thoại, điện thoại và xe robot cùng nối vào một mạng Wifi. Trên màn hình có joystick: mỗi giây app gửi khoảng 20 lệnh “tiến - quay trái - lùi” cho xe, còn xe đẩy ngược về ảnh từ camera phía đầu. 20 lần mỗi giây nghe nhiều, nhưng nếu chỉ gửi 5 lần, xe sẽ giật cục như người mới tập lái.",
          },
          { type: "heading", text: "Điều khiển từ xa an toàn" },
          {
            type: "list",
            items: [
              "Mất sóng thì chậm lại: nếu vài phần giây không nhận được lệnh, robot tự giảm tốc hoặc dừng - không thể phóng đi khi “người lái” đã mất liên lạc.",
              "Công tắc “người cầm mới chạy” (dead man's switch): tay buông khỏi nút là robot ngừng ngay - người lái xe lửa và máy xúc đất đều dùng đúng kiểu công tắc này.",
              "Nút dừng khẩn cấp luôn ở tay người: mọi hệ thống điều khiển từ xa đều cần một nút dừng không cần robot “đồng ý”.",
            ],
          },
          {
            type: "tip",
            text: "Gọi video là lượng dữ liệu lớn nhất trong nhà bạn - robot truyền ảnh cũng vậy. Nén ảnh trước khi gửi, hoặc chỉ truyền khi có người yêu cầu: pin và băng thông sẽ “cảm ơn” bạn.",
          },
          {
            type: "paragraph",
            text: "Một robot nghe được lệnh từ xa đã hay, nhưng một đội robot nghe được lẫn nhau còn hay hơn nhiều. Bài cuối của module - và của bản nâng cấp này - nói về bầy robot: khi nhiều robot nhỏ cùng làm việc như một đội.",
          },
        ],
      },
      {
        id: "l-giao-tiep-3",
        title: "Đội robot: khi robot làm việc nhóm",
        minutes: 6,
        blocks: [
          {
            type: "paragraph",
            text: "Nhìn lên trời đêm: hàng trăm đèn bay xếp thành hình pháo hoa mà không đâm vào nhau. Nhìn vào kho hàng lớn: hàng nghìn xe robot chở kệ đi lại mà không tắc nghẽn. Không có ai ngồi chỉ huy từng chiếc từ trên xuống - vậy họ làm được chuyện đó bằng cách nào?",
          },
          { type: "heading", text: "Bầy robot là gì?" },
          {
            type: "paragraph",
            text: "Bầy robot (robot swarm) là nhiều robot nhỏ thay cho một robot khổng lồ. Trong kho Amazon, hàng nghìn xe AGV (xe tự hành chở hàng) chia lối cho nhau thay vì một siêu xe chở mọi thứ; ngoài trời, đám drone trình diễn ánh sáng là bầy robot bay - mỗi chiếc chỉ giữ vị trí so với hàng xóm, cả đội thành hình đẹp.",
          },
          { type: "heading", text: "Chia việc không cần “sếp”" },
          {
            type: "list",
            items: [
              "Bầu chọn việc: robot giơ tay “tôi lấy ô này”, robot gần nhất nhận việc, cả đội không giành nhau.",
              "Thuê ô trước khi đi qua: muốn đi qua ô nào phải “thuê” trước - nhờ vậy không hai xe cùng lao vào một ô và tránh va chạm.",
              "Chỉ cần biết hàng xóm gần: mỗi robot không cần bản đồ toàn kho - như kiến truyền tin theo mùi (pheromone), thông tin tự lan từ chiếc này sang chiếc kế bên.",
              "Không có “sếp” trung tâm: không ai giữ toàn bộ kế hoạch, mất một robot không sụp cả đội.",
            ],
          },
          { type: "heading", text: "Ưu và nhược điểm của đội robot" },
          {
            type: "list",
            items: [
              "Ưu - bền: hỏng một chiếc, số còn lại chia lại việc cho nhau, hệ thống vẫn chạy.",
              "Ưu - mở rộng dễ: muốn kho gấp đôi chỉ cần thêm robot, không cần đổi sang robot khổng lồ to gấp đôi.",
              "Nhược - khó gỡ lỗi: khi cả đội làm sai, khó tìm thủ phạm vì lỗi lan truyền giữa nhiều robot.",
              "Nhược - cần đồng bộ: các robot phải cùng một giao thức và cùng một “đồng hồ”, nếu không đội hình sẽ rối loạn.",
            ],
          },
          {
            type: "tip",
            text: "Nhiều robot nhỏ thường thắng một robot khổng lồ. Hãy nhớ câu này mỗi khi thiết kế hệ thống: một robot to chạm tới giới hạn sức nâng thì dừng, còn một đội robot nhỏ chỉ cần thêm thành viên.",
          },
          {
            type: "paragraph",
            text: "Vậy là bạn đã đi hết bản nâng cấp 2025: từ robot biết tự học cho tới đội robot biết phối hợp. Việc còn lại chỉ có một - hãy quay lại phần mô phỏng, cho robot chạy, “nói chuyện” với nó qua từng lệnh, và tự tay cảm nhận tất cả những gì bạn vừa học.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-giao-tiep-1",
        text: "Giao thức (protocol) tồn tại để làm gì khi các robot “nói chuyện” với nhau?",
        options: [
          "Để đổi sóng vô tuyến thành tiếng người cho dễ nghe",
          "Để cả hai bên theo cùng bộ quy tắc: chào hỏi, đánh số gói, kiểm tra đủ-thiếu, gửi lại gói mất",
          "Để tăng công suất phát của đài, sóng mạnh thêm gấp đôi",
          "Để robot chỉ được phép nói chuyện lúc nửa đêm khi ít nhiễu",
        ],
        correctIndex: 1,
        explanation:
          "Giao thức là bộ quy tắc chung để hai bên hiểu nhau: chào hỏi đúng cách, đánh số gói để phát hiện gói mất, kiểm tra gói hỏng và gửi lại khi cần - như nhắc lại câu bị sóng gió “nuốt”.",
      },
      {
        id: "q-giao-tiep-2",
        text: "Tình huống nào nên chọn Bluetooth thay vì Wifi?",
        options: [
          "Robot cần truyền video camera độ nét cao về điện thoại liên tục",
          "Robot cần tải bản đồ chi tiết hàng trăm MB mỗi lần khởi động",
          "Tay cầm điều khiển xe robot trong tầm vài chục mét, chỉ cần gửi lệnh ngắn và tiết kiệm pin",
          "Robot ở tầng ba cần luôn nối được với router đặt ở tầng trệt",
        ],
        correctIndex: 2,
        explanation:
          "Bluetooth thắng ở khoản gần, ít dữ liệu và tiết kiệm pin - đúng đặc tả của tay điều khiển. Truyền video hay nối qua router khoảng cách xa là sân của Wifi.",
      },
      {
        id: "q-giao-tiep-3",
        text: "Công tắc “người cầm mới chạy” (dead man's switch) bảo vệ điều gì?",
        options: [
          "Bảo vệ pin robot khỏi bị cạn khi phải làm việc nhiều",
          "Bảo vệ sóng wifi khỏi nhiễu từ mạng của nhà bên cạnh",
          "Giúp robot chạy nhanh hơn khi người điều khiển đứng yên",
          "Người buông tay là robot dừng ngay - robot không thể tự phóng đi khi mất người cầm",
        ],
        correctIndex: 3,
        explanation:
          "Công tắc dead man's switch chỉ cho robot chạy khi tay người vẫn đặt trên nút: người buông tay, vấp ngã hay mất kiểm soát thì robot dừng ngay lập tức.",
      },
      {
        id: "q-giao-tiep-4",
        text: "Lợi ích lớn nhất của bầy robot (robot swarm) so với một robot khổng lồ là gì?",
        options: [
          "Bền và dễ mở rộng: hỏng một chiếc cả đội vẫn chạy, muốn mạnh hơn chỉ cần thêm robot",
          "Không cần pin vì các robot sạc chéo lẫn cho nhau",
          "Không cần giao thức vì mỗi robot tự quyết hết mọi thứ",
          "Luôn rẻ hơn một robot khổng lồ ở mọi trường hợp",
        ],
        correctIndex: 0,
        explanation:
          "Điểm mạnh cốt lõi của bầy robot là bền - mất một thành viên không sụp hệ thống - và mở rộng dễ. Tuy nhiên bầy vẫn cần giao thức chia việc, và không phải lúc nào cũng rẻ hơn.",
      },
    ],
  },
];
