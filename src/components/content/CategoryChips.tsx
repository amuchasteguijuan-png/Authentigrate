"use client";

import { cn } from "@/lib/utils";
import type { ContentCategory } from "@/types";

interface Props {
  categories: readonly ContentCategory[];
  active: ContentCategory | "All";
  onSelect: (c: ContentCategory | "All") => void;
}

export function CategoryChips({ categories, active, onSelect }: Props) {
  const all: (ContentCategory | "All")[] = ["All", ...categories];
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide md:mx-0 md:px-0">
      {all.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onSelect(c)}
          className={cn(
            "shrink-0 rounded-full border px-4 py-1.5 text-sm transition-colors",
            active === c
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:bg-secondary",
          )}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
