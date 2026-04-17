"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { AvailabilitySlot } from "@/types";
import { Button } from "@/components/ui/button";
import {
  formatDayNum,
  formatDayShort,
  formatTime,
} from "@/lib/format";
import { cn } from "@/lib/utils";

interface Props {
  navigatorId: string;
  slots: AvailabilitySlot[];
}

export function AvailabilityStrip({ navigatorId, slots }: Props) {
  const days = useMemo(() => {
    const byDay = new Map<string, AvailabilitySlot[]>();
    for (const s of slots) {
      const key = new Date(s.startsAt).toDateString();
      const list = byDay.get(key) ?? [];
      list.push(s);
      byDay.set(key, list);
    }
    return Array.from(byDay.entries()).map(([key, list]) => ({
      key,
      iso: list[0].startsAt,
      slots: list,
    }));
  }, [slots]);

  const [activeDay, setActiveDay] = useState(days[0]?.key);
  const active = days.find((d) => d.key === activeDay) ?? days[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {days.map((d) => (
          <button
            key={d.key}
            type="button"
            onClick={() => setActiveDay(d.key)}
            className={cn(
              "flex min-w-[64px] flex-col items-center rounded-2xl border px-3 py-2 text-sm transition-colors",
              d.key === active?.key
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-secondary",
            )}
          >
            <span className="text-xs uppercase tracking-wide opacity-80">
              {formatDayShort(d.iso)}
            </span>
            <span className="text-lg font-semibold leading-tight">
              {formatDayNum(d.iso)}
            </span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {active?.slots.map((s) => (
          <Button
            key={s.id}
            asChild
            variant="outline"
            size="sm"
            className="justify-center"
          >
            <Link href={`/book/${navigatorId}?slot=${s.id}`}>
              {formatTime(s.startsAt)}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
