"use client";

import { FlaskConical, ListOrdered, MousePointerClick, Play } from "lucide-react";
import type { ApiContent, ProgressRecord } from "@/lib/types";
import { RobotSimulator } from "./robot-simulator";
import { toast } from "@/hooks/use-toast";
import { useSaveProgress } from "@/hooks/use-academy";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface LabViewProps {
  content: ApiContent;
  records: ProgressRecord[];
}

const HOW_TO = [
  { icon: ListOrdered, title: "Xếp chuỗi lệnh", text: "Nhấn các nút Tiến, Quay trái, Quay phải để thêm lệnh vào chương trình." },
  { icon: MousePointerClick, title: "Kiểm tra & chỉnh sửa", text: "Xem lại danh sách lệnh đánh số, dùng Hoàn tác hoặc Xóa hết nếu cần thay đổi." },
  { icon: Play, title: "Chạy chương trình", text: "Nhấn Chạy chương trình và xem robot thực hiện từng lệnh tới đích." },
];

export function LabView({ content, records }: LabViewProps) {
  const save = useSaveProgress();

  const completedLevelIds = records
    .filter((r) => r.kind === "sim" && r.completed)
    .map((r) => r.key.replace(/^sim:/, ""));

  // Any level shipping pickups (gem cells) turns on the collecting wording.
  const hasPickupLevels = content.simLevels.some((lv) => (lv.pickups?.length ?? 0) > 0);

  const handleLevelComplete = (levelId: string, stars: number) => {
    // Star rating maps to a saved score: 3 stars = 100, 2 stars = 70, 1 star = 40.
    const score = stars >= 3 ? 100 : stars === 2 ? 70 : 40;
    // Keep the best result only: an existing completed record with an equal or
    // higher score stops the save, otherwise the upsert improves the score.
    const existing = records.find((r) => r.kind === "sim" && r.key === `sim:${levelId}`);
    if (existing && existing.completed && existing.score !== null && existing.score >= score) {
      return;
    }
    save.mutate(
      { key: `sim:${levelId}`, kind: "sim", moduleSlug: "lab", score, completed: true },
      {
        onSuccess: () => {
          toast({
            title: "Xuất sắc!",
            description:
              stars >= 3
                ? "Robot tới đích và thu thập đủ vật phẩm với số lệnh tối ưu. 3 sao đã được lưu."
                : `Robot hoàn thành nhiệm vụ với ${stars} sao. Tiến độ đã được lưu.`,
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

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
            <FlaskConical className="h-6 w-6 text-primary" aria-hidden />
            Phòng lab lập trình robot
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Đây chính là tinh thần robotics thực tế: robot không hiểu ý bạn - nó chỉ chạy đúng chuỗi lệnh bạn
            lập trình. Hãy đưa robot tới cờ đích mà không đâm vào vật cản.
            {hasPickupLevels &&
              " Với các màn có vật phẩm, hãy thu thập đủ vật phẩm trên đường đi trước khi tới đích."}
          </p>
        </div>
        <Card className="py-3">
          <CardContent className="px-4">
            <p className="text-sm">
              <span className="font-bold text-emerald-600">{completedLevelIds.length}</span>
              <span className="text-muted-foreground">/{content.simLevels.length} cấp độ hoàn thành</span>
            </p>
          </CardContent>
        </Card>
      </div>

      <RobotSimulator
        levels={content.simLevels}
        completedLevelIds={completedLevelIds}
        onLevelComplete={handleLevelComplete}
      />

      <Card className="py-6">
        <CardHeader>
          <CardTitle className="text-lg">Hướng dẫn nhanh</CardTitle>
          <CardDescription>Ba bước để lập trình robot của bạn.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {HOW_TO.map((s, i) => (
            <div key={i} className="flex gap-3 rounded-xl border bg-muted/40 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <s.icon className="h-4 w-4 text-primary" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold">{s.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
