"use client";

import { useState } from "react";
import { ArrowLeft, CheckCircle2, Lightbulb, RotateCcw, XCircle } from "lucide-react";
import type { ApiContent } from "@/lib/types";
import type { QuizGradeResponse } from "@/hooks/use-academy";
import { useSubmitQuiz } from "@/hooks/use-academy";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

interface QuizViewProps {
  content: ApiContent;
  moduleSlug: string;
  onBack: () => void;
}

export function QuizView({ content, moduleSlug, onBack }: QuizViewProps) {
  const submit = useSubmitQuiz();
  const [answers, setAnswers] = useState<Record<string, number | undefined>>({});
  const [result, setResult] = useState<QuizGradeResponse | null>(null);

  const m = content.modules.find((x) => x.slug === moduleSlug);

  if (!m) {
    return (
      <Card className="py-6">
        <CardContent className="flex flex-col items-center gap-3 text-center">
          <p className="text-muted-foreground">Không tìm thấy bài kiểm tra này.</p>
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Quay lại
          </Button>
        </CardContent>
      </Card>
    );
  }

  const resultMap = new Map((result?.results ?? []).map((r) => [r.questionId, r]));
  const answeredCount = m.questions.filter((q) => answers[q.id] !== undefined).length;
  const answeredAll = answeredCount === m.questions.length;

  const onSubmit = () => {
    if (!answeredAll) return;
    submit.mutate(
      {
        moduleId: m.slug,
        answers: m.questions.map((q) => ({ questionId: q.id, answerIndex: answers[q.id] as number })),
      },
      {
        onSuccess: (res) => {
          setResult(res);
          if (res.passed) {
            toast({ title: "Chúc mừng, bạn đã đậu!", description: `Điểm: ${res.score}%. Tiến độ đã được lưu.` });
          } else {
            toast({ title: "Chưa đạt - đừng lo!", description: "Đọc phần giải thích bên dưới rồi làm lại lần nữa nhé." });
          }
        },
        onError: (e) => {
          toast({
            title: "Không nộp bài được",
            description: e instanceof Error ? e.message : "Vui lòng thử lại.",
            variant: "destructive",
          });
        },
      }
    );
  };

  const retry = () => {
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" size="sm" className="-ml-2" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Về mô-đun: {m.title}
        </Button>
        <Badge variant="secondary">
          Đã trả lời {answeredCount}/{m.questions.length}
        </Badge>
      </div>

      {result && (
        <Card className={cn("py-6", result.passed ? "border-emerald-300 dark:border-emerald-800" : "border-amber-300 dark:border-amber-800")}>
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-3 text-xl">
              Kết quả: {result.score}%
              <Badge className={result.passed ? "bg-emerald-600" : "bg-amber-600"}>
                {result.passed ? "Đậu" : "Chưa đạt"}
              </Badge>
            </CardTitle>
            <CardDescription>
              Đúng {result.correctCount}/{result.total} câu.
              {result.passed
                ? " Kết quả đã được ghi vào tiến độ của bạn."
                : " Cần đúng ít nhất 2/3 câu để đậu. Hãy đọc giải thích và thử lại!"}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-3">
            <Button variant="outline" onClick={retry}>
              <RotateCcw className="h-4 w-4" aria-hidden />
              Làm lại
            </Button>
            <Button onClick={onBack}>Quay lại mô-đun</Button>
          </CardContent>
        </Card>
      )}

      {!result && (
        <Progress
          value={m.questions.length > 0 ? (answeredCount / m.questions.length) * 100 : 0}
          className="h-2"
          aria-label={`Đã trả lời ${answeredCount}/${m.questions.length} câu`}
        />
      )}

      <div className="flex flex-col gap-4">
        {m.questions.map((q, qi) => {
          const res = resultMap.get(q.id);
          return (
            <Card key={q.id} className="py-6">
              <CardHeader>
                <CardTitle className="text-base font-semibold leading-relaxed">
                  Câu {qi + 1}. {q.text}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <RadioGroup
                  value={answers[q.id] !== undefined ? String(answers[q.id]) : ""}
                  onValueChange={(v) => setAnswers((prev) => ({ ...prev, [q.id]: Number(v) }))}
                  disabled={!!result}
                  className="gap-3"
                  aria-label={`Câu hỏi ${qi + 1}`}
                >
                  {q.options.map((opt, oi) => {
                    const chosen = answers[q.id] === oi;
                    const isCorrect = res ? res.correctIndex === oi : null;
                    return (
                      <div
                        key={oi}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border p-3 transition-colors",
                          res && isCorrect && "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40",
                          res && chosen && !isCorrect && "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40",
                          !res && chosen && "border-primary/60 bg-muted/60"
                        )}
                      >
                        <RadioGroupItem value={String(oi)} id={`${q.id}-${oi}`} />
                        <Label htmlFor={`${q.id}-${oi}`} className="flex-1 cursor-pointer font-normal">
                          {opt}
                        </Label>
                        {res && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden />}
                        {res && chosen && !isCorrect && <XCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden />}
                      </div>
                    );
                  })}
                </RadioGroup>
                {res && (
                  <div className="flex gap-2 rounded-xl bg-muted/60 p-3">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <p className="text-sm text-muted-foreground">
                      {res.correct ? "Chính xác. " : `Chưa đúng - đáp án là "${q.options[res.correctIndex]}". `}
                      {res.explanation}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {!result && (
        <div className="flex justify-end">
          <Button size="lg" onClick={onSubmit} disabled={!answeredAll || submit.isPending}>
            {submit.isPending ? "Đang chấm bài..." : "Nộp bài"}
          </Button>
        </div>
      )}
    </div>
  );
}
