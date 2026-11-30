// Mở rộng bảng thuật ngữ RoboLab: 20 thuật ngữ mới (bản nâng cấp 2025).
// Định nghĩa viết cho người mới bắt đầu: ngắn gọn, có ví dụ đời thường khi phù hợp.
// Dữ liệu tuân thủ chặt chẽ các kiểu dữ liệu trong src/lib/types.ts.

import type { GlossaryTermData } from "@/lib/types";

export const glossaryAdditions: GlossaryTermData[] = [
  {
    term: "Bậc tự do",
    definition:
      "Số hướng chuyển động độc lập mà một robot hoặc một bộ phận của nó thực hiện được, ví dụ tay robot có sáu khớp là sáu bậc tự do. Càng nhiều bậc tự do thì robot càng linh hoạt nhưng phần cơ khí càng phức tạp.",
    category: "Khái niệm",
  },
  {
    term: "Khớp nối",
    definition:
      "Bộ phận cơ khí cho phép hai phần của robot xoay hoặc gập lại với nhau quanh một trục, giống khuỷu tay của bạn. Tay robot có nhiều khớp nối đặt nối tiếp nên với tay tới được nhiều vị trí.",
    category: "Phần cứng",
  },
  {
    term: "Động học thuận",
    definition:
      "Bài toán tính vị trí và hướng của đầu tay robot khi đã biết góc quay của từng khớp. Ví dụ: khớp vai quay 30 độ, khớp khuỷu quay 45 độ thì đầu tay robot đang ở đâu.",
    category: "Khái niệm",
  },
  {
    term: "Động học ngược",
    definition:
      "Bài toán ngược của động học thuận: biết trước vị trí đích rồi tính ngược ra từng khớp phải quay bao nhiêu độ để với tay tới đích. Tay robot gắp linh kiện trên dây chuyền dùng động học ngược mỗi lần vươn tay.",
    category: "Khái niệm",
  },
  {
    term: "Gripper",
    definition:
      "Bộ tay gắp đặt ở đầu tay robot, gồm hai càng kẹp mở ra khép vào để nắm giữ vật, đóng vai như bàn tay của bạn. Gripper kẹp linh kiện điện tử khi tay robot lắp ráp điện thoại.",
    category: "Phần cứng",
  },
  {
    term: "Điểm ảnh (pixel)",
    definition:
      "Điểm sáng nhỏ nhất tạo nên một tấm ảnh kỹ thuật số, giống một ô li ti trong bức tranh ghép từ hàng triệu ô màu. Mỗi điểm ảnh lưu một giá trị màu riêng, và camera của robot nhìn ảnh chính là nhìn hàng triệu điểm ảnh này.",
    category: "Khái niệm",
  },
  {
    term: "Xử lý ảnh",
    definition:
      "Dùng chương trình để phân tích tấm ảnh camera chụp: tách màu, tìm đường viền, làm rõ chi tiết. Robot dùng xử lý ảnh để phân biệt vạch kẻ đường với mặt đường, hoặc tìm quả chín giữa lá xanh.",
    category: "Lập trình",
  },
  {
    term: "Ngưỡng màu",
    definition:
      "Dải giá trị màu được chọn trước để tách vật cần tìm ra khỏi phần còn lại của ảnh, ví dụ chọn dải màu cam để camera trích quả cam khỏi nền xanh. Đặt ngưỡng lệch là robot nhận nhầm hoặc bỏ sót vật.",
    category: "Lập trình",
  },
  {
    term: "Thị giác máy",
    definition:
      "Khả năng robot dùng camera cùng chương trình để nhìn và hiểu môi trường, như nhận biết làn đường, biển báo hay người đi bộ. Xe tự hành là ứng dụng lớn nhất của thị giác máy.",
    category: "Khái niệm",
  },
  {
    term: "Nhận diện vật thể",
    definition:
      "Phần thị giác máy trả lời câu hỏi trong ảnh có những vật gì và nằm ở đâu, ví dụ drone giao hàng nhận ra bãi đáp giữa muôn vàn mái nhà. Robot phân loại bưu kiện cũng dựa vào nhận diện vật thể.",
    category: "Khái niệm",
  },
  {
    term: "Camera stereo",
    definition:
      "Hai camera giống hệt nhau đặt cạnh nhau chụp cùng một lúc, hoạt động như đôi mắt người; so sánh hai tấm ảnh cho biết vật ở gần hay xa. Robot dùng camera stereo để ước lượng khoảng cách tới vật.",
    category: "Phần cứng",
  },
  {
    term: "Lidar",
    definition:
      "Cảm biến phát tia laze quét quanh và đo thời gian tia dội lại để dựng bản đồ ba chiều rất chính xác của xung quanh. Xe tự hành thường gắn lidar trên nóc để thấy vật cản ở xa trong bóng tối.",
    category: "Phần cứng",
  },
  {
    term: "Học máy",
    definition:
      "Cách máy tính tự rút ra quy luật từ rất nhiều dữ liệu, thay vì được người lập trình từng bước. Ví dụ: cho máy xem hàng nghìn tấm ảnh mèo được dán nhãn, máy tự học cách nhận ra mèo.",
    category: "Khái niệm",
  },
  {
    term: "Dữ liệu huấn luyện",
    definition:
      "Tập ví dụ có sẵn đáp án dùng để dạy học máy, ví dụ hàng nghìn ảnh được ghi chú “có người” hoặc “không có người”. Dữ liệu sai hoặc thiếu thì máy học ra kết quả sai, như học bài giáo trình lỗi.",
    category: "Khái niệm",
  },
  {
    term: "Học tăng cường",
    definition:
      "Cách robot học bằng thử và sai: hành động được điểm thưởng thì lặp lại, bị trừ điểm thì né tránh, dần dần tìm ra cách làm giỏi nhất - giống bạn luyện chơi cờ qua từng ván thua.",
    category: "Khái niệm",
  },
  {
    term: "Mạng neuron nhân tạo",
    definition:
      "Mô hình học máy lấy cảm hứng từ não người, gồm hàng nghìn “tế bào tính” nhỏ nối mạng với nhau; mỗi tế bào nhận tín hiệu, xử lý rồi truyền đi. Đây là nền tảng của phần lớn hệ thống học máy ngày nay.",
    category: "Khái niệm",
  },
  {
    term: "Giao thức truyền thông",
    definition:
      "Bộ quy tắc chung để hai thiết bị điện trao đổi dữ liệu đúng cách, giống hai người phải thống nhất nói tiếng nào trước khi trò chuyện. Robot dùng các giao thức như I2C, UART để vi điều khiển “nói chuyện” với cảm biến.",
    category: "Lập trình",
  },
  {
    term: "Bầy robot (swarm)",
    definition:
      "Nhiều robot nhỏ hợp tác theo nhóm, mỗi con chỉ theo vài luật đơn giản nhưng cộng lại giải được việc lớn, như đàn ong cùng xây tổ. Kho hàng dùng bầy robot nhỏ chở đồ thay cho một robot khổng lồ.",
    category: "Khái niệm",
  },
  {
    term: "Hàm",
    definition:
      "Đoạn chương trình được đặt tên và đóng gói để gọi lại nhiều lần, ví dụ hàm tien(2) lệnh robot tiến 2 ô. Chia chương trình thành các hàm giúp code ngắn gọn và dễ sửa lỗi.",
    category: "Lập trình",
  },
  {
    term: "Trung bình trượt",
    definition:
      "Cách làm mượt số đo bằng cách lấy trung bình của vài phép đo gần nhất, giúp bỏ bớt nhiễu. Robot đứng yên mà cảm biến nhảy số 18, 32, 21 thì trung bình trượt cho kết quả ổn định hơn.",
    category: "Lập trình",
  },
];
