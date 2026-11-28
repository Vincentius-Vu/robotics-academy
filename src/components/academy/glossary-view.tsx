"use client";

import { useMemo, useState } from "react";
import { BookMarked, Search } from "lucide-react";
import type { ApiContent } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface GlossaryViewProps {
  content: ApiContent;
}

export function GlossaryView({ content }: GlossaryViewProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(content.glossary.map((g) => g.category))),
    [content]
  );

  const filtered = content.glossary.filter((g) => {
    const q = query.trim().toLowerCase();
    const matchQuery = !q || g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q);
    const matchCategory = !category || g.category === category;
    return matchQuery && matchCategory;
  });

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Từ điển thuật ngữ</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {content.glossary.length} thuật ngữ robotics được giải thích ngắn gọn bằng tiếng Việt.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm thuật ngữ, ví dụ: cảm biến..."
            className="pl-9"
            aria-label="Tìm kiếm thuật ngữ"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo chủ đề">
          <button
            type="button"
            onClick={() => setCategory(null)}
            className={cn(
              "rounded-full border px-3 py-1 text-sm transition-colors",
              !category ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
            )}
            aria-pressed={!category}
          >
            Tất cả
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(category === c ? null : c)}
              className={cn(
                "rounded-full border px-3 py-1 text-sm transition-colors",
                category === c ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
              )}
              aria-pressed={category === c}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="py-8">
          <CardContent className="text-center text-muted-foreground">
            Không tìm thấy thuật ngữ nào khớp với từ khoá "{query}".
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((g) => (
            <Card key={g.term} className="py-5">
              <CardContent className="flex flex-col gap-2 px-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-semibold">
                    <BookMarked className="h-4 w-4 text-primary" aria-hidden />
                    {g.term}
                  </h3>
                  <Badge variant="secondary" className="shrink-0">
                    {g.category}
                  </Badge>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{g.definition}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
