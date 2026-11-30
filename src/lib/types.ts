// Shared domain types for RoboLab - Robotics Academy for beginners

export type Dir = "north" | "east" | "south" | "west";

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "example"; title: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface LessonData {
  /** Stable id, e.g. "l-robot-la-gi-1" */
  id: string;
  title: string;
  minutes: number;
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

export type ProgressKind = "lesson" | "quiz" | "sim";

export interface ProgressRecord {
  key: string;
  kind: ProgressKind;
  moduleSlug: string;
  score: number | null;
  completed: boolean;
  updatedAt: string;
}
