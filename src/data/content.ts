// Nội dung học tiếng Việt cho RoboLab - học viện robotics tương tác cho người mới bắt đầu.
// Dữ liệu tuân thủ chặt chẽ các kiểu dữ liệu trong src/lib/types.ts.
// Mô-đun 1-8 đặt trong content-modules-*.ts; phần mở rộng 2025 (mô-đun 9-12,
// bài học bổ sung, thuật ngữ và cấp độ lab) đặt trong expand-*.ts.

import type { AcademyContent } from "@/lib/types";
import { modulesPart1 } from "./content-modules-1-4";
import { modulesPart2 } from "./content-modules-5-8";
import { modulesTayRobotThiGiac } from "./expand-modules-9-10";
import { modulesAiGiaoTiep } from "./expand-modules-11-12";
import { extraLessonsBySlug } from "./expand-extra-lessons";
import { glossaryAdditions } from "./expand-glossary";
import { extraSimLevels } from "./expand-sim-levels";
import { lesson2RFK } from "./lesson-2r-fk";
import { lesson2RIK } from "./lesson-2r-ik";
import { lessonTrajJoint } from "./lesson-traj-khop";

export const academyContent: AcademyContent = {
  modules: [
    ...modulesPart1,
    ...modulesPart2,
    ...modulesTayRobotThiGiac,
    ...modulesAiGiaoTiep,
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
    {
      term: "Điện áp",
      definition:
        "Lực đẩy điện chạy trong dây dẫn, giống áp lực nước trong ống: áp lực càng lớn điện được đẩy càng mạnh; đo bằng vôn (V), ví dụ pin kiềm 1,5 V.",
      category: "Phần cứng",
    },
    {
      term: "Dòng điện",
      definition:
        "Lượng điện chảy qua dây dẫn mỗi giây, giống lượng nước chảy trong ống; đo bằng ampe (A), ví dụ động cơ rút dòng lớn hơn đèn LED rất nhiều lần.",
      category: "Phần cứng",
    },
    {
      term: "Dung lượng pin",
      definition:
        "Lượng điện mà pin chứa được, đo bằng mAh giống dung tích bình nước; ví dụ pin 2000 mAh nuôi robot dùng 500 mA được khoảng 4 giờ.",
      category: "Phần cứng",
    },
    {
      term: "Pin Li-ion",
      definition:
        "Loại pin sạc nhẹ có dung lượng lớn với mỗi cell khoảng 3,7 V, dùng trong điện thoại và drone; cần bộ sạc chuyên dụng và tuyệt đối không chọc thủng.",
      category: "Phần cứng",
    },
    {
      term: "Cầu chì",
      definition:
        "Bộ phận tự cắt mạch khi dòng điện vượt mức cho phép để bảo vệ robot khỏi cháy, giống aptomat trong nhà; cầu chì đã cắt phải thay cái mới.",
      category: "Phần cứng",
    },
    {
      term: "PWM",
      definition:
        "Kỹ thuật bật tắt nguồn rất nhanh để điều chỉnh tốc độ động cơ mà không cần giảm điện áp nguồn, giống bật tắt quạt liên tục để gió vừa phải.",
      category: "Phần cứng",
    },
    {
      term: "Encoder",
      definition:
        "Cảm biến đếm số vòng quay của bánh xe để robot biết mình đã đi được bao xa, giống chiếc đồng hồ đếm km gắn trên xe đạp.",
      category: "Phần cứng",
    },
    {
      term: "Gia tốc kế",
      definition:
        "Cảm biến đo sự thay đổi tốc độ và độ nghiêng của robot, giống cơ quan thăng bằng trong tai giúp bạn nhận ra mình đang ngã.",
      category: "Phần cứng",
    },
    {
      term: "Con quay hồi chuyển",
      definition:
        "Cảm biến đo độ xoay và hướng nghiêng của robot, giúp drone biết mình đang nghiêng về phía nào để tự giữ thăng bằng.",
      category: "Phần cứng",
    },
    {
      term: "Tay robot",
      definition:
        "Cánh máy có nhiều khớp chuyển động giống cánh tay người, dùng để hàn, lắp ráp hoặc gắp vật trên dây chuyền nhà máy.",
      category: "Khái niệm",
    },
    {
      term: "Robot công nghiệp",
      definition:
        "Robot làm việc trong nhà máy với nhiệm vụ cố định và độ chính xác cao, ví dụ tay robot hàn thân xe ô tô hàng nghìn lần mỗi ngày.",
      category: "Khái niệm",
    },
    {
      term: "Robot cộng tác (Cobot)",
      definition:
        "Robot được thiết kế để làm việc an toàn ngay cạnh con người nhờ cảm biến dừng khi chạm người, giống một đồng nghiệp chia việc trong xưởng.",
      category: "Khái niệm",
    },
    {
      term: "AGV",
      definition:
        "Xe tự hành vận chuyển hàng hóa trong kho và nhà máy, chạy theo vạch hoặc bản đồ được bố trí sẵn như nhân viên giao hàng nội bộ.",
      category: "Khái niệm",
    },
    {
      term: "Bảo trì",
      definition:
        "Chăm sóc robot định kỳ như siết ốc, vệ sinh cảm biến và kiểm tra pin để robot luôn hoạt động tin cậy, giống bảo dưỡng xe đạp hay xe máy.",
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
      parSteps: 3,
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
      maxCommands: 10,
      parSteps: 7,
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
      parSteps: 9,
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
      parSteps: 5,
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
      parSteps: 11,
    },
    {
      id: "level-6",
      name: "Gom linh kiện đầu tiên",
      mission:
        "Kho linh kiện vừa đặt 2 thùng hàng dọc đường đi của robot. Hãy điều khiển robot đi qua cả 2 ô vật phẩm để gom đủ, sau đó đưa robot tới ô cờ ở góc trên bên phải.",
      hint: "Đi thẳng về phía bắc hết cột trái, sau đó quay phải và băng qua hàng trên cùng.",
      gridSize: 6,
      start: { x: 0, y: 5, dir: "north" },
      goalCell: { x: 5, y: 0 },
      walls: [{ x: 2, y: 1 }, { x: 2, y: 2 }, { x: 2, y: 3 }],
      maxCommands: 14,
      pickups: [{ x: 0, y: 2 }, { x: 3, y: 0 }],
      parSteps: 11,
    },
    {
      id: "level-7",
      name: "Kho hàng hai góc",
      mission:
        "Ca làm việc sắp hết, kho cần robot kiểm 3 kiện hàng đặt ở ba khu khác nhau. Hãy dẫn robot đi qua lần lượt 3 ô vật phẩm rồi đưa tới ô cờ ở góc dưới bên phải.",
      hint: "Tiến một ô rồi quay trái đi sang phải lấy kiện đầu, sau đó rẽ xuống giữa bản đồ và chéo dần xuống góc dưới bên phải.",
      gridSize: 6,
      start: { x: 0, y: 0, dir: "south" },
      goalCell: { x: 5, y: 5 },
      walls: [{ x: 1, y: 4 }, { x: 2, y: 3 }, { x: 5, y: 3 }],
      maxCommands: 18,
      pickups: [{ x: 1, y: 1 }, { x: 3, y: 2 }, { x: 4, y: 4 }],
      parSteps: 14,
    },
    {
      id: "level-8",
      name: "Mê cung xoắn ốc",
      mission:
        "Những bức tường dày xếp thành đường xoắn ốc dẫn vào trung tâm bản đồ. Robot cần gom đủ 2 linh kiện nằm dọc hành trình rồi len vào đúng tâm xoắn ốc, nơi cờ đang chờ.",
      hint: "Đi hết cột trái rồi quay phải, đi hết hàng thứ hai rồi quay phải, xuống hai ô rồi quay phải lần cuối để vào tâm xoắn ốc.",
      gridSize: 7,
      start: { x: 0, y: 6, dir: "north" },
      goalCell: { x: 3, y: 3 },
      walls: [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 2, y: 0 },
        { x: 3, y: 0 },
        { x: 4, y: 0 },
        { x: 5, y: 0 },
        { x: 6, y: 0 },
        { x: 5, y: 1 },
        { x: 6, y: 1 },
        { x: 1, y: 2 },
        { x: 2, y: 2 },
        { x: 3, y: 2 },
        { x: 5, y: 2 },
        { x: 6, y: 2 },
        { x: 1, y: 3 },
        { x: 2, y: 3 },
        { x: 5, y: 3 },
        { x: 6, y: 3 },
        { x: 1, y: 4 },
        { x: 2, y: 4 },
        { x: 3, y: 4 },
        { x: 4, y: 4 },
        { x: 5, y: 4 },
        { x: 6, y: 4 },
        { x: 1, y: 5 },
        { x: 2, y: 5 },
        { x: 3, y: 5 },
        { x: 4, y: 5 },
        { x: 5, y: 5 },
        { x: 6, y: 5 },
        { x: 1, y: 6 },
        { x: 2, y: 6 },
        { x: 3, y: 6 },
        { x: 4, y: 6 },
        { x: 5, y: 6 },
        { x: 6, y: 6 },
      ],
      maxCommands: 18,
      pickups: [{ x: 0, y: 2 }, { x: 4, y: 2 }],
      parSteps: 15,
    },
    {
      id: "level-9",
      name: "Sàn nhà máy",
      mission:
        "Sàn nhà máy có 3 dải kệ hàng dài xếp thành những lối đi song song, mỗi lối đặt một thùng hàng cần kiểm đếm. Hãy đưa robot đi qua cả 3 ô vật phẩm, mỗi ô ở một lối đi, rồi tới ô cờ ở góc trên bên phải.",
      hint: "Đi ngang hết sàn dưới, leo qua khe bên phải rồi men theo các lối đi theo hình chữ S tới đích.",
      gridSize: 7,
      start: { x: 0, y: 6, dir: "north" },
      goalCell: { x: 6, y: 0 },
      walls: [
        { x: 0, y: 5 },
        { x: 1, y: 5 },
        { x: 2, y: 5 },
        { x: 3, y: 5 },
        { x: 4, y: 5 },
        { x: 5, y: 5 },
        { x: 0, y: 3 },
        { x: 1, y: 3 },
        { x: 2, y: 3 },
        { x: 4, y: 3 },
        { x: 5, y: 3 },
        { x: 6, y: 3 },
        { x: 0, y: 1 },
        { x: 1, y: 1 },
        { x: 2, y: 1 },
        { x: 3, y: 1 },
        { x: 4, y: 1 },
        { x: 5, y: 1 },
      ],
      maxCommands: 26,
      pickups: [{ x: 4, y: 6 }, { x: 3, y: 4 }, { x: 3, y: 2 }],
      parSteps: 24,
    },
    {
      id: "level-10",
      name: "Thử thách tổng hợp",
      mission:
        "Mức cuối cùng tổng hợp mọi kỹ năng đã học: mê cung hỗn hợp với 4 vật phẩm rải rác khắp bản đồ. Hãy lập trình lộ trình gom đủ 4 vật phẩm rồi đưa robot tới ô cờ ở góc trên bên phải để hoàn thành thử thách.",
      hint: "Quét ngang hàng dưới cùng, leo cột phải, cắt ngang giữa bản đồ rồi men theo hàng gần đỉnh tới cờ.",
      gridSize: 8,
      start: { x: 0, y: 7, dir: "north" },
      goalCell: { x: 7, y: 0 },
      walls: [
        { x: 1, y: 1 },
        { x: 2, y: 1 },
        { x: 4, y: 2 },
        { x: 5, y: 2 },
        { x: 6, y: 2 },
        { x: 1, y: 3 },
        { x: 2, y: 3 },
        { x: 2, y: 4 },
        { x: 3, y: 4 },
        { x: 4, y: 4 },
        { x: 5, y: 4 },
        { x: 6, y: 5 },
        { x: 1, y: 6 },
        { x: 2, y: 6 },
        { x: 3, y: 6 },
        { x: 4, y: 6 },
        { x: 5, y: 6 },
      ],
      maxCommands: 31,
      pickups: [{ x: 5, y: 7 }, { x: 7, y: 6 }, { x: 3, y: 3 }, { x: 6, y: 1 }],
      parSteps: 28,
    },
  ],
};

// ==== Mở rộng 2025: gắn bài học bổ sung, thuật ngữ và cấp độ lab mới ====
// Bài học "bài 3" của từng module cũ được nối vào cuối danh sách bài học đó.
for (const m of academyContent.modules) {
  const extras = extraLessonsBySlug[m.slug];
  if (extras && extras.length > 0) {
    m.lessons.push(...extras);
  }
}
academyContent.glossary.push(...glossaryAdditions);
academyContent.simLevels.push(...extraSimLevels);

// ==== Bài học tương tác 2025: chùm discovery-9 gắn vào module 9 ====
// FK (Sprint 1) -> IK (Sprint 3) -> Quỹ đạo khớp (Sprint 3): cùng một tay
// robot 2 khớp, ba câu hỏi được lật nối tiếp theo lời kết từng bài trước.
const moduleTayRobot = academyContent.modules.find((m) => m.slug === "tay-robot-va-dong-hoc");
if (moduleTayRobot) {
  moduleTayRobot.lessons.push(lesson2RFK);
  moduleTayRobot.lessons.push(lesson2RIK);
  moduleTayRobot.lessons.push(lessonTrajJoint);
}
