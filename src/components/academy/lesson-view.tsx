"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Bot,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  Clock,
  Compass,
  Eye,
  EyeOff,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  Loader2,
  MessageSquareText,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import type { ApiContent, ContentBlock, PredictionOptionData, ProgressRecord } from "@/lib/types";
import type { GoFn } from "./academy-app";
import { toast } from "@/hooks/use-toast";
import { useSaveProgress } from "@/hooks/use-academy";
import { Arm2RWidget } from "./arm2r-widget";
import { Arm2RIKWidget } from "./arm2r-ik-widget";
import { JointTrajectoryWidget } from "./joint-trajectory-widget";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface LessonViewProps {
  content: ApiContent;
  records: ProgressRecord[];
  lessonId: string;
  go: GoFn;
}

// ---------- Phase rail cho bài discovery-9 ----------
// Block được gán pha theo thứ tự xuất hiện (nguồn sự thật duy nhất: dữ liệu).
const PHASES = [
  { key: "challenge", label: "Thử thách", short: "1" },
  { key: "observe", label: "Quan sát", short: "2" },
  { key: "predict", label: "Dự đoán", short: "3" },
  { key: "discover", label: "Khám phá", short: "4" },
  { key: "formalize", label: "Công thức", short: "5" },
  { key: "experiment", label: "Thí nghiệm", short: "6" },
  { key: "implement", label: "Triển khai", short: "7" },
  { key: "validate", label: "Kiểm chứng", short: "8" },
  { key: "reflect", label: "Suy ngẫm", short: "9" },
] as const;

/**
 * Ánh xạ block -> pha 9 bước, dựa trên heading "N. Tên pha" có sẵn trong dữ liệu
 * hoặc loại block đặc trưng (predict/experiment/code/validate/reflect).
 */
function phaseOfBlock(block: ContentBlock, index: number, total: number): number {
  const m = block.type === "heading" ? /^([1-9])\.\s/.exec(block.text.trim()) : null;
  if (m) {
    const n = Number(m[1]);
    if (n >= 1 && n <= 9) return n;
  }
  switch (block.type) {
    case "predict":
      return 3;
    case "experiment":
      return 6;
    case "code":
      return 7;
    case "validate":
      return 8;
    case "reflect":
      return 9;
    default:
      // Fallback: theo tiến độ tương đối trong bài.
      return Math.max(1, Math.min(9, Math.ceil(((index + 1) / total) * 9)));
  }
}

// ---------- Predict block ----------
interface PredictBlockProps {
  block: Extract<ContentBlock, { type: "predict" }>;
  lessonId: string;
  moduleSlug: string;
}

function PredictBlock({ block, lessonId, moduleSlug }: PredictBlockProps) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const save = useSaveProgress();

  /**
   * Cam kết lựa chọn — đồng thời lưu vào Progress (kind "predict"):
   * score 100 = đúng, 50 = nghe hợp lý nhưng chưa đúng, 0 = sai.
   * Lưu một lần khi chốt; chọn lại sau khi tải lại trang sẽ ghi đè (upsert).
   */
  const commit = (i: number) => {
    setChosen(i);
    setRevealed(true);
    const verdict = block.options[i].verdict;
    const score = verdict === "correct" ? 100 : verdict === "plausible" ? 50 : 0;
    save.mutate(
      {
        key: `predict:${lessonId}:${block.id}`,
        kind: "predict",
        moduleSlug,
        score,
        completed: true,
      },
      {
        onError: () =>
          toast({
            title: "Không lưu được dự đoán",
            description: "Tiến độ dự đoán chưa được ghi lại — bạn vẫn tiếp tục bài học được.",
            variant: "destructive",
          }),
      }
    );
  };

  const optionStyle = (opt: PredictionOptionData): string => {
    if (chosen === null) return "";
    if (opt.verdict === "correct") return "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40";
    if (chosen === (block.options.indexOf(opt) as number)) {
      return "border-rose-300 bg-rose-50 dark:bg-rose-950/30";
    }
    return "opacity-60";
  };

  const verdictBadge = (opt: PredictionOptionData) =>
    chosen === null ? null : opt.verdict === "correct" ? (
      <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Đúng</Badge>
    ) : opt.verdict === "plausible" ? (
      <Badge variant="secondary">Nghe hợp lý nhưng chưa đúng</Badge>
    ) : (
      <Badge variant="destructive">Không đúng</Badge>
    );

  return (
    <div className="rounded-xl border-2 border-dashed p-4">
      <p className="mb-3 flex items-start gap-2 font-medium">
        <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
        {block.prompt}
      </p>
      <div className="flex flex-col gap-2">
        {block.options.map((opt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              if (chosen === null) {
                commit(i);
              }
            }}
            disabled={chosen !== null}
            className={cn(
              "rounded-lg border p-3 text-left text-sm leading-relaxed transition-colors",
              "hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              optionStyle(opt)
            )}
            aria-pressed={chosen === i}
          >
            <span className="flex items-center justify-between gap-2">
              <span>{opt.text}</span>
              {verdictBadge(opt)}
            </span>
            {chosen !== null && (
              <span className="mt-2 block text-sm text-muted-foreground">{opt.feedback}</span>
            )}
          </button>
        ))}
      </div>
      {revealed && (
        <p className="mt-3 rounded-lg bg-muted/50 p-3 text-sm leading-relaxed">
          <Sparkles className="mr-1.5 inline h-4 w-4 text-amber-500" aria-hidden />
          {block.reveal}
        </p>
      )}
    </div>
  );
}

// ---------- Experiment block ----------
function ExperimentBlock({ block }: { block: Extract<ContentBlock, { type: "experiment" }> }) {
  return (
    <div className="rounded-xl border-2 border-primary/25 bg-primary/[0.03] p-4">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
        <FlaskConical className="h-4 w-4" aria-hidden />
        Phòng thí nghiệm tương tác
      </p>
      {block.widget === "arm2r-fk" ? (
        <Arm2RWidget params={block.params} />
      ) : block.widget === "arm2r-ik" ? (
        <Arm2RIKWidget params={block.params} />
      ) : block.widget === "joint-trajectory" ? (
        <JointTrajectoryWidget params={block.params} />
      ) : (
        <p className="text-sm text-muted-foreground">Widget chưa được hỗ trợ.</p>
      )}
      {block.tasks.length > 0 && (
        <div className="mt-4 rounded-lg border bg-card p-3">
          <p className="mb-2 text-sm font-semibold">Nhiệm vụ của bạn</p>
          <ol className="flex flex-col gap-2">
            {block.tasks.map((t, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <span className="text-foreground/90">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

// ---------- Code block (điền chỗ trống) ----------
function CodeBlock({ block }: { block: Extract<ContentBlock, { type: "code" }> }) {
  const parts = useMemo(() => {
    const chunks: string[] = [];
    let rest = block.template;
    for (const b of block.blanks) {
      const at = rest.indexOf("____");
      if (at === -1) {
        chunks.push(rest);
        rest = "";
        break;
      }
      chunks.push(rest.slice(0, at));
      rest = rest.slice(at + 4);
    }
    chunks.push(rest);
    return chunks;
  }, [block.template, block.blanks]);

  const [values, setValues] = useState<string[]>(block.blanks.map(() => ""));
  const [checked, setChecked] = useState(false);
  const [showHints, setShowHints] = useState<boolean[]>(block.blanks.map(() => false));

  const norm = (s: string) => s.trim().replace(/\s+/g, "").toLowerCase();
  const allCorrect = checked && block.blanks.every((b, i) => norm(values[i]) === norm(b.answer));
  const anyWrong = checked && !allCorrect;

  return (
    <div className="rounded-xl border bg-zinc-950 p-4 text-zinc-50 dark:bg-zinc-900">
      <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
        <MessageSquareText className="h-4 w-4" aria-hidden />
        Hoàn thiện hàm {block.language === "ts" ? "TypeScript" : block.language}
      </p>
      <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-relaxed">
        {parts.map((chunk, i) => (
          <span key={i}>
            {chunk}
            {i < block.blanks.length && (
              <input
                type="text"
                value={values[i]}
                onChange={(e) => {
                  const v = e.target.value;
                  setValues((prev) => prev.map((x, j) => (j === i ? v : x)));
                  if (checked) setChecked(false);
                }}
                placeholder="điền biểu thức…"
                aria-label={`Chỗ trống số ${i + 1}`}
                spellCheck={false}
                size={12}
                className={cn(
                  "mx-1 rounded border bg-zinc-800 px-1.5 py-0.5 font-mono text-sm outline-none",
                  checked
                    ? norm(values[i]) === norm(block.blanks[i].answer)
                      ? "border-emerald-500 text-emerald-300"
                      : "border-rose-500 text-rose-300"
                    : "border-zinc-600 focus:border-sky-400 text-sky-200"
                )}
              />
            )}
          </span>
        ))}
      </pre>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setChecked(true)}>
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
          Chạy thử
        </Button>
      </div>
      {checked && (
        <div className="mt-3 rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm leading-relaxed">
          {allCorrect ? (
            <p className="text-emerald-300">
              <CheckCircle2 className="mr-1.5 inline h-4 w-4" aria-hidden />
              Hoàn hảo! {block.explanation}
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              <p className="text-rose-300">Chưa khớp — xem gợi ý từng chỗ trống dưới đây rồi thử lại:</p>
              {block.blanks.map((b, i) =>
                norm(values[i]) !== norm(b.answer) ? (
                  <p key={i} className="rounded border border-zinc-700 bg-zinc-800/60 p-2 text-zinc-300">
                    <Lightbulb className="mr-1.5 inline h-4 w-4 text-amber-400" aria-hidden />
                    Chỗ trống {i + 1}: {showHints[i] ? b.hint : (
                      <button type="button" className="underline" onClick={() => setShowHints((prev) => prev.map((x, j) => (j === i ? true : x)))}>
                        hiện gợi ý
                      </button>
                    )}
                  </p>
                ) : null
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------- Validate block ----------
function ValidateBlock({ block }: { block: Extract<ContentBlock, { type: "validate" }> }) {
  return (
    <div className="rounded-xl border p-4">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
        <Compass className="h-4 w-4 text-primary" aria-hidden />
        {block.caption}
      </p>
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cấu hình</TableHead>
              <TableHead>Tính tay (giải tích)</TableHead>
              <TableHead>Widget (mô phỏng)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {block.rows.map((r, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{r.label}</TableCell>
                <TableCell className="font-mono">{r.analytical}</TableCell>
                <TableCell className="font-mono">{r.simulated}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// ---------- Reflect block ----------
function ReflectBlock({ block }: { block: Extract<ContentBlock, { type: "reflect" }> }) {
  const [answer, setAnswer] = useState("");
  const [showExemplar, setShowExemplar] = useState(false);
  const enough = answer.trim().length >= 30;

  return (
    <div className="rounded-xl border-2 border-dashed border-amber-300/70 bg-amber-50/40 p-4 dark:border-amber-700/50 dark:bg-amber-950/20">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-300">
        <MessageSquareText className="h-4 w-4" aria-hidden />
        Suy ngẫm bằng lời của bạn
      </p>
      <ul className="mb-3 flex flex-col gap-2">
        {block.prompts.map((q, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-foreground/90">
            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
            <span>{q}</span>
          </li>
        ))}
      </ul>
      <Textarea
        value={answer}
        onChange={(e) => {
          setAnswer(e.target.value);
          if (showExemplar) setShowExemplar(false);
        }}
        placeholder="Viết suy nghĩ của bạn vào đây (tối thiểu vài câu)…"
        aria-label="Ô trả lời suy ngẫm"
        rows={4}
        className="bg-card"
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button size="sm" disabled={!enough} onClick={() => setShowExemplar(true)}>
          {showExemplar ? <EyeOff className="h-3.5 w-3.5" aria-hidden /> : <Eye className="h-3.5 w-3.5" aria-hidden />}
          So với câu trả lời mẫu
        </Button>
        <span className="text-xs text-muted-foreground">
          {enough ? "Sẵn sàng đối chiếu" : `Viết thêm ${Math.max(0, 30 - answer.trim().length)} ký tự nữa`}
        </span>
      </div>
      {showExemplar && (
        <div className="mt-3 rounded-lg border border-amber-300 bg-card p-3 text-sm leading-relaxed">
          <p className="mb-1 flex items-center gap-1.5 font-semibold">
            <BookOpenCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden />
            Câu trả lời mẫu
          </p>
          {block.exemplar}
        </div>
      )}
    </div>
  );
}

function BlockRenderer({
  block,
  index,
  total,
  lessonId,
  moduleSlug,
}: {
  block: ContentBlock;
  index: number;
  total: number;
  lessonId: string;
  moduleSlug: string;
}) {
  switch (block.type) {
    case "paragraph":
      return <p className="leading-relaxed text-foreground/90">{block.text}</p>;
    case "heading":
      return <h3 className="mt-1 text-lg font-semibold">{block.text}</h3>;
    case "list":
      return (
        <ul className="flex flex-col gap-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2">
              <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span className="leading-relaxed text-foreground/90">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "tip":
      return (
        <div className="flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
          <Lightbulb className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
          <p className="text-sm leading-relaxed text-emerald-900 dark:text-emerald-200">{block.text}</p>
        </div>
      );
    case "example":
      return (
        <div className="rounded-xl border bg-muted/40 p-4">
          <p className="mb-2 text-sm font-semibold">{block.title}</p>
          <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-relaxed text-foreground/90">
            {block.text}
          </pre>
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                {block.headers.map((h, i) => (
                  <TableHead key={i}>{h}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {block.rows.map((row, ri) => (
                <TableRow key={ri}>
                  {row.map((cell, ci) => (
                    <TableCell key={ci}>{cell}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      );
    // ---------- 5 block tương tác mới ----------
    case "predict":
      return <PredictBlock block={block} lessonId={lessonId} moduleSlug={moduleSlug} />;
    case "experiment":
      return <ExperimentBlock block={block} />;
    case "code":
      return <CodeBlock block={block} />;
    case "validate":
      return <ValidateBlock block={block} />;
    case "reflect":
      return <ReflectBlock block={block} />;
    default:
      return null;
  }
}

// ---------- AI Tutor dock (kiểu Socrates, gọi /api/tutor) ----------
interface TutorTurn {
  role: "learner" | "tutor";
  content: string;
}

function TutorDock({ lessonId, phaseLabel }: { lessonId: string; phaseLabel: string }) {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<TutorTurn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setError(null);
    setBusy(true);
    const history = turns.slice(-12);
    setTurns((t) => [...t, { role: "learner", content: text }]);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId,
          phase: phaseLabel,
          studentInput: text,
          history,
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error ?? "Trợ giảng chưa phản hồi được.");
      }
      setTurns((t) => [...t, { role: "tutor", content: data.reply as string }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối trợ giảng.");
    } finally {
      setBusy(false);
      requestAnimationFrame(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
      });
    }
  }, [input, busy, turns, lessonId, phaseLabel]);

  const quickAsk = (q: string) => {
    if (busy) return;
    setInput(q);
  };

  return (
    <>
      {/* Nút mở trợ giảng */}
      <Button
        variant={open ? "secondary" : "default"}
        size="sm"
        className="fixed bottom-5 right-5 z-40 gap-1.5 shadow-lg"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="tutor-dock"
      >
        <Bot className="h-4 w-4" aria-hidden />
        {open ? "Đóng trợ giảng" : "Hỏi trợ giảng"}
      </Button>

      {open && (
        <div
          id="tutor-dock"
          role="dialog"
          aria-label="Trợ giảng AI RoboLab"
          className="fixed bottom-20 right-5 z-40 flex max-h-[70vh] w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl"
        >
          <div className="flex items-center gap-2 border-b bg-muted/40 px-4 py-3">
            <Bot className="h-5 w-5 text-primary" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">Trợ giảng RoboLab</p>
              <p className="truncate text-xs text-muted-foreground">Pha: {phaseLabel} — hỏi trước khi giải</p>
            </div>
          </div>

          <div ref={scrollRef} className="max-h-80 flex-1 overflow-y-auto px-4 py-3" aria-live="polite">
            {turns.length === 0 && (
              <div className="flex flex-col gap-2 py-2">
                <p className="text-sm text-muted-foreground">
                  Trợ giảng sẽ gợi dẫn thay vì đưa đáp án ngay. Bạn muốn bắt đầu từ đâu?
                </p>
                {[
                  "Em chưa hiểu công thức này dùng làm gì.",
                  "Vì sao đoạn thứ hai lại nghiêng theo góc q1 + q2?",
                  "Cho em một ví dụ đơn giản để tự kiểm tra.",
                ].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => quickAsk(q)}
                    className="rounded-full border bg-muted/40 px-3 py-1.5 text-left text-xs text-foreground/80 transition-colors hover:border-primary/50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div className="flex flex-col gap-2.5">
              {turns.map((t, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[92%] rounded-xl px-3 py-2 text-sm leading-relaxed",
                    t.role === "learner"
                      ? "ml-auto bg-primary text-primary-foreground"
                      : "mr-auto bg-muted"
                  )}
                >
                  {t.content}
                </div>
              ))}
              {busy && (
                <div className="mr-auto flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                  Trợ giảng đang suy nghĩ…
                </div>
              )}
              {error && <p className="text-xs text-rose-600">{error}</p>}
            </div>
          </div>

          <div className="flex gap-2 border-t bg-card p-3">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send();
                }
              }}
              placeholder="Hỏi trợ giảng… (Enter gửi, Shift+Enter xuống dòng)"
              aria-label="Câu hỏi gửi trợ giảng"
              rows={2}
              className="min-h-9 resize-none text-sm"
            />
            <Button size="icon" onClick={() => void send()} disabled={busy || !input.trim()} aria-label="Gửi câu hỏi">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

export function LessonView({ content, records, lessonId, go }: LessonViewProps) {
  const save = useSaveProgress();

  const entries = content.modules.flatMap((m) => m.lessons.map((lesson) => ({ module: m, lesson })));
  const idx = entries.findIndex((e) => e.lesson.id === lessonId);

  if (idx === -1) {
    return (
      <Card className="py-6">
        <CardContent className="flex flex-col items-center gap-3 text-center">
          <p className="text-muted-foreground">Không tìm thấy bài học này.</p>
          <Button variant="outline" onClick={() => go("learn", { moduleSlug: null })}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Về danh sách bài học
          </Button>
        </CardContent>
      </Card>
    );
  }

  const { module: m, lesson } = entries[idx];
  const prev = entries[idx - 1];
  const next = entries[idx + 1];
  const completed = records.some((r) => r.kind === "lesson" && r.key === `lesson:${lesson.id}` && r.completed);
  const isDiscovery = lesson.blocks.some(
    (b) => b.type === "predict" || b.type === "experiment" || b.type === "code" || b.type === "validate" || b.type === "reflect"
  );

  const toggleComplete = () => {
    save.mutate(
      { key: `lesson:${lesson.id}`, kind: "lesson", moduleSlug: m.slug, completed: !completed },
      {
        onSuccess: () => {
          toast({
            title: completed ? "Đã bỏ đánh dấu hoàn thành" : "Đã hoàn thành bài học",
            description: completed ? undefined : "Tiến độ của bạn đã được lưu lại.",
          });
        },
        onError: (e) => {
          toast({
            title: "Không lưu được tiến độ",
            description: e instanceof Error ? e.message : "Vui lòng thử lại.",
            variant: "destructive",
          });
        },
      }
    );
  };

  // Phase hiện tại: pha của block cuối cùng người học đang xem — dùng tổng số block
  // để tính pha kết thúc cho phase rail trạng thái hoàn thành tương đối.
  const currentPhase = isDiscovery
    ? phaseOfBlock(lesson.blocks[lesson.blocks.length - 1], lesson.blocks.length - 1, lesson.blocks.length)
    : 1;
  const phaseLabel = PHASES[Math.max(0, Math.min(8, currentPhase - 1))].label;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" size="sm" className="-ml-2" onClick={() => go("learn", { moduleSlug: m.slug })}>
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Về mô-đun: {m.title}
        </Button>
        <Badge variant="secondary" className="gap-1">
          <Clock className="h-3 w-3" aria-hidden />
          {lesson.minutes} phút đọc
        </Badge>
      </div>

      <Card className="py-6">
        <CardContent className="flex flex-col gap-5">
          <div>
            <p className="text-sm text-muted-foreground">
              Mô-đun {m.order}: {m.title} - Bài {idx - entries.findIndex((e) => e.module.slug === m.slug) + 1}
              {isDiscovery && " · Bài học khám phá tương tác"}
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight">{lesson.title}</h1>
          </div>
          <Separator />

          {/* Phase rail: bản đồ 9 pha của bài học khám phá */}
          {isDiscovery && (
            <nav aria-label="Các pha bài học" className="overflow-x-auto rounded-xl border bg-muted/30 p-3">
              <ol className="flex min-w-max items-center gap-1">
                {PHASES.map((ph, i) => {
                  const done = i + 1 < currentPhase;
                  const active = i + 1 === currentPhase;
                  return (
                    <li key={ph.key} className="flex items-center gap-1">
                      <span
                        className={cn(
                          "flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-xs font-semibold",
                          done
                            ? "bg-primary/15 text-primary"
                            : active
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                        )}
                        aria-current={active ? "step" : undefined}
                      >
                        {done ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> : ph.short}
                      </span>
                      <span
                        className={cn(
                          "hidden whitespace-nowrap text-xs sm:inline",
                          active ? "font-semibold text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {ph.label}
                      </span>
                      {i < PHASES.length - 1 && (
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" aria-hidden />
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          <div className="flex flex-col gap-4">
            {lesson.blocks.map((block, i) => (
              <BlockRenderer
                key={i}
                block={block}
                index={i}
                total={lesson.blocks.length}
                lessonId={lesson.id}
                moduleSlug={m.slug}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {prev ? (
          <Button variant="outline" onClick={() => go("learn", { lessonId: prev.lesson.id })}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Bài trước
          </Button>
        ) : (
          <span />
        )}
        <Button
          onClick={toggleComplete}
          disabled={save.isPending}
          variant={completed ? "secondary" : "default"}
          aria-pressed={completed}
        >
          {completed ? (
            <>
              <RotateCcw className="h-4 w-4" aria-hidden />
              Bỏ đánh dấu
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              Đánh dấu hoàn thành
            </>
          )}
        </Button>
        {next ? (
          <Button variant="outline" onClick={() => go("learn", { lessonId: next.lesson.id })}>
            Bài tiếp theo
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        ) : (
          <span />
        )}
      </div>

      {completed && next && (
        <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <CircleDashed className="h-4 w-4" aria-hidden />
          Giỏi lắm! Tiếp tục với "{next.lesson.title}" nhé.
        </p>
      )}

      {/* AI Tutor dock — chỉ bài discovery-9 có trợ giảng Socrates */}
      {isDiscovery && <TutorDock lessonId={lesson.id} phaseLabel={phaseLabel} />}
    </div>
  );
}
