"use client";

import { useMemo, useState } from "react";
import { CategoryChips } from "@/components/content/CategoryChips";
import { ContentCard } from "@/components/content/ContentCard";
import { CATEGORIES, CONTENT } from "@/data/content";
import type { ContentCategory } from "@/types";

export default function ContentPage() {
  const [active, setActive] = useState<ContentCategory | "All">("All");
  const items = useMemo(
    () =>
      active === "All" ? CONTENT : CONTENT.filter((c) => c.category === active),
    [active],
  );
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6 md:max-w-none md:px-8">
      <div className="mb-5 flex flex-col gap-2">
        <h1 className="text-3xl font-semibold leading-tight md:text-4xl">
          Field notes from people who've moved.
        </h1>
        <p className="text-sm text-muted-foreground md:text-base">
          Articles, short videos and tips on expat life, wellness and career
          abroad — written by our Cultural Navigators.
        </p>
      </div>
      <div className="mb-6">
        <CategoryChips
          categories={CATEGORIES}
          active={active}
          onSelect={setActive}
        />
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {items.map((item) => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>
      {items.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted-foreground">
          No articles in this category yet.
        </p>
      )}
    </div>
  );
}
