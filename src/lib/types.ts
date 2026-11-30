// Shared domain types for RoboLab - Robotics Academy for beginners

export type Dir = "north" | "east" | "south" | "west";

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "example"; title: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  // ---------- Blocks tương tác (mở rộng 2025 — bài học khám phá 9 pha) ----------
  | {
      /** Pha DỰ ĐOÁN: sinh viên cam kết lựa chọn trước khi biết đúng/sai. */
      type: "predict";
      id: string;
      prompt: string;
      options: PredictionOptionData[];
      /** Câu giải thích tổng kết, chỉ hiện sau khi đã chọn. */
      reveal: string;
    }
  | {
      /** Pha THÍ NGHIỆM: widget mô phỏng tương tác kèm nhiệm vụ. */
      type: "experiment";
      id: string;
      /** Widget đã đăng ký trong widget registry của lesson-view. */
      widget: "arm2r-fk" | "arm2r-ik" | "joint-trajectory";
      /** Tham số khởi tạo cho widget (ép kiểu an toàn phía client). */
      params?: Record<string, number>;
      /** Các nhiệm vụ sinh viên phải làm với widget. */
      tasks: string[];
    }
  | {
      /** Pha TRIỂN KHAI: điền chỗ trống trong khung code (code-to-physics). */
      type: "code";
      id: string;
      language: "ts";
      /** Khung code có chỗ trống đánh dấu bằng ____ (4 gạch dưới). */
      template: string;
      /** Đáp án từng chỗ trống theo thứ tự xuất hiện trong template. */
      blanks: { answer: string; hint: string }[];
      /** Giải thích hiện ra sau khi điền đúng toàn bộ. */
      explanation: string;
    }
  | {
      /** Pha KIỂM CHỨNG: bảng đối chiếu giá trị tính tay vs mô phỏng. */
      type: "validate";
      id: string;
      caption: string;
      /** Mỗi dòng: nhãn cấu hình, giá trị giải tích, giá trị mô phỏng. */
      rows: { label: string; analytical: string; simulated: string }[];
    }
  | {
      /** Pha SUY NGẪM: câu hỏi mở, có câu trả lời mẫu để tự đối chiếu sau. */
      type: "reflect";
      id: string;
      prompts: string[];
      /** Câu trả lời mẫu — chỉ mở sau khi sinh viên đã viết suy nghĩ của mình. */
      exemplar: string;
    };

export interface PredictionOptionData {
  text: string;
  /** correct: đúng; plausible: nghe hợp lý nhưng sai; wrong: sai rõ ràng. */
  verdict: "correct" | "plausible" | "wrong";
  /** Phản hồi riêng cho lựa chọn này, hiện sau khi sinh viên cam kết. */
  feedback: string;
}

/** Widget mô phỏng đã đăng ký cho block "experiment". */
export type ExperimentWidget = "arm2r-fk" | "arm2r-ik" | "joint-trajectory";

export interface LessonData {
  /** Stable id, e.g. "l-robot-la-gi-1" */
  id: string;
  title: string;
  minutes: number;
  /**
   * Mẫu trình bày: "classic" (mặc định — render dàn xếp như cũ) hoặc
   * "discovery-9" (bài học khám phá 9 pha, có phase rail dẫn dắt).
   * Thiếu trường này coi như "classic" — bài cũ không hỏng.
   */
  template?: "classic" | "discovery-9";
  blocks: ContentBlock[];
}

export interface QuizQuestionData {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type ModuleIcon =
  | "bot"
  | "sensor"
  | "motor"
  | "code"
  | "compass"
  | "battery"
  | "factory"
  | "wrench"
  | "arm"
  | "eye"
  | "brain"
  | "radio";

export type ModuleColor =
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "teal"
  | "orange"
  | "fuchsia"
  | "lime"
  | "yellow"
  | "green"
  | "red"
  | "pink";

export interface ModuleData {
  slug: string;
  title: string;
  description: string;
  icon: ModuleIcon;
  color: ModuleColor;
  order: number;
  lessons: LessonData[];
  quiz: QuizQuestionData[];
}

export interface GlossaryTermData {
  term: string;
  definition: string;
  category: string;
}

export interface SimLevelData {
  id: string;
  name: string;
  mission: string;
  hint: string;
  gridSize: number;
  /** x = column (0 = leftmost), y = row (0 = topmost). dir "north" decreases y. */
  start: { x: number; y: number; dir: Dir };
  goalCell: { x: number; y: number };
  walls: { x: number; y: number }[];
  maxCommands: number;
  /**
   * Optional cells the robot must step on before (or while) reaching the goal.
   * Success requires: all pickups collected AND robot on goalCell.
   */
  pickups?: { x: number; y: number }[];
  /** Optimal command count (from state-space BFS). Used for star rating. */
  parSteps?: number;
}

export interface AcademyContent {
  modules: ModuleData[];
  glossary: GlossaryTermData[];
  simLevels: SimLevelData[];
}

// ---------- API DTOs ----------

export interface ApiQuestion {
  id: string;
  text: string;
  options: string[];
}

export interface ApiLesson {
  id: string;
  title: string;
  minutes: number;
  blocks: ContentBlock[];
}

export interface ApiModule {
  slug: string;
  title: string;
  description: string;
  icon: ModuleIcon;
  color: ModuleColor;
  order: number;
  lessons: ApiLesson[];
  questions: ApiQuestion[];
}

export interface ApiContent {
  modules: ApiModule[];
  glossary: GlossaryTermData[];
  simLevels: SimLevelData[];
}

export interface GradeResult {
  questionId: string;
  correct: boolean;
  correctIndex: number;
  explanation: string;
}

export type ProgressKind =
  | "lesson"
  | "quiz"
  | "sim"
  /** Bài học khám phá: mỗi lần sinh viên cam kết một dự đoán (block predict). */
  | "predict";

export interface ProgressRecord {
  key: string;
  kind: ProgressKind;
  moduleSlug: string;
  score: number | null;
  completed: boolean;
  updatedAt: string;
}
