"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  formatDayNum,
  formatDayShort,
  formatMonth,
  formatTime,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Navigator } from "@/types";

const TOPICS = [
  "First session / intake",
  "Expat adjustment & grief",
  "Career & identity abroad",
  "Relationships & family",
  "Visa / admin anxiety",
  "Something else",
];

interface Props {
  navigator: Navigator;
  initialSlotId?: string;
}

type Step = "slot" | "topic" | "confirm" | "success";

export function BookingFlow({ navigator, initialSlotId }: Props) {
  const groupedDays = useMemo(() => {
    const byDay = new Map<string, typeof navigator.availabilitySlots>();
    for (const s of navigator.availabilitySlots) {
      const k = new Date(s.startsAt).toDateString();
      const l = byDay.get(k) ?? [];
      l.push(s);
      byDay.set(k, l);
    }
    return Array.from(byDay.entries()).map(([key, slots]) => ({
      key,
      iso: slots[0].startsAt,
      slots,
    }));
  }, [navigator.availabilitySlots]);

  const initialSlot =
    navigator.availabilitySlots.find((s) => s.id === initialSlotId) ?? null;
  const initialDayKey = initialSlot
    ? new Date(initialSlot.startsAt).toDateString()
    : groupedDays[0]?.key;

  const [step, setStep] = useState<Step>(initialSlot ? "topic" : "slot");
  const [slotId, setSlotId] = useState<string | null>(
    initialSlot?.id ?? null,
  );
  const [dayKey, setDayKey] = useState(initialDayKey);
  const [topic, setTopic] = useState<string | null>(null);
  const [notes, setNotes] = useState("");

  const slot = navigator.availabilitySlots.find((s) => s.id === slotId) ?? null;
  const activeDay = groupedDays.find((d) => d.key === dayKey) ?? groupedDays[0];

  function gotoTopic() {
    if (slotId) setStep("topic");
  }
  function gotoConfirm() {
    if (topic) setStep("confirm");
  }
  function confirm() {
    setStep("success");
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6 md:px-8">
      <Link
        href={`/navigator/${navigator.id}`}
        className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to profile
      </Link>

      <Card className="flex items-center gap-4 p-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-muted">
          <Image
            src={navigator.photoUrl}
            alt={navigator.name}
            fill
            sizes="60px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{navigator.name}</p>
          <p className="line-clamp-1 text-xs text-muted-foreground">
            {navigator.tagline}
          </p>
        </div>
        <Badge variant="accent">
          ${navigator.hourlyRateUsd} / {navigator.sessionLengthMin}m
        </Badge>
      </Card>

      <ol className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
        <StepDot active={step === "slot"} done={step !== "slot"} label="1 Time" />
        <span className="h-px flex-1 bg-border" />
        <StepDot
          active={step === "topic"}
          done={step === "confirm" || step === "success"}
          label="2 Topic"
        />
        <span className="h-px flex-1 bg-border" />
        <StepDot
          active={step === "confirm"}
          done={step === "success"}
          label="3 Confirm"
        />
      </ol>

      {step === "slot" && (
        <section className="mt-6 flex flex-col gap-4">
          <h1 className="text-2xl font-semibold">Pick a time</h1>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {groupedDays.map((d) => (
              <button
                key={d.key}
                type="button"
                onClick={() => setDayKey(d.key)}
                className={cn(
                  "flex min-w-[64px] flex-col items-center rounded-2xl border px-3 py-2 text-sm",
                  d.key === activeDay?.key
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
            {activeDay?.slots.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlotId(s.id)}
                className={cn(
                  "rounded-full border px-3 py-2 text-sm",
                  slotId === s.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:bg-secondary",
                )}
              >
                {formatTime(s.startsAt)}
              </button>
            ))}
          </div>
          <Button size="lg" disabled={!slotId} onClick={gotoTopic}>
            Continue
          </Button>
        </section>
      )}

      {step === "topic" && slot && (
        <section className="mt-6 flex flex-col gap-4">
          <h1 className="text-2xl font-semibold">What brings you here?</h1>
          <p className="text-sm text-muted-foreground">
            {navigator.name} will use this to prepare for your session.
          </p>
          <div className="grid grid-cols-1 gap-2">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={cn(
                  "rounded-2xl border px-4 py-3 text-left text-sm",
                  topic === t
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-card hover:bg-secondary",
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <label className="flex flex-col gap-2 text-sm">
            <span className="font-medium">Anything else (optional)</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="I've just moved, I'm feeling..."
              className="resize-none rounded-2xl border border-border bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setStep("slot")}
              className="flex-1"
            >
              Back
            </Button>
            <Button
              size="lg"
              disabled={!topic}
              onClick={gotoConfirm}
              className="flex-1"
            >
              Continue
            </Button>
          </div>
        </section>
      )}

      {step === "confirm" && slot && topic && (
        <section className="mt-6 flex flex-col gap-4">
          <h1 className="text-2xl font-semibold">Confirm your session</h1>
          <Card className="p-5">
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-center justify-between">
                <span className="text-muted-foreground">When</span>
                <span className="font-medium">
                  {formatDayShort(slot.startsAt)}{" "}
                  {formatMonth(slot.startsAt)} {formatDayNum(slot.startsAt)} ·{" "}
                  {formatTime(slot.startsAt)}
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span className="font-medium">{slot.durationMin} min</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-muted-foreground">With</span>
                <span className="font-medium">{navigator.name}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-muted-foreground">Topic</span>
                <span className="font-medium">{topic}</span>
              </li>
              <li className="flex items-center justify-between border-t border-border/60 pt-3">
                <span className="text-muted-foreground">Total</span>
                <span className="text-lg font-semibold text-terracotta">
                  ${navigator.hourlyRateUsd}
                </span>
              </li>
            </ul>
          </Card>
          <div className="flex items-start gap-2 rounded-2xl bg-secondary p-4 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              Demo only — no payment will be charged. Your booking won't be
              saved beyond this session.
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setStep("topic")}
              className="flex-1"
            >
              Back
            </Button>
            <Button size="lg" onClick={confirm} className="flex-1">
              Confirm & pay
            </Button>
          </div>
        </section>
      )}

      {step === "success" && slot && (
        <section className="mt-10 flex flex-col items-center gap-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="text-2xl font-semibold">Session booked.</h1>
          <p className="max-w-md text-sm text-muted-foreground">
            We'll email you a calendar invite and a link to your video room.
          </p>
          <Card className="mt-2 w-full p-5 text-left">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <span className="text-[10px] font-medium uppercase tracking-wide">
                  {formatMonth(slot.startsAt)}
                </span>
                <span className="text-xl font-semibold leading-tight">
                  {formatDayNum(slot.startsAt)}
                </span>
              </div>
              <div>
                <p className="font-semibold">{navigator.name}</p>
                <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {formatDayShort(slot.startsAt)} · {formatTime(slot.startsAt)}{" "}
                  · {slot.durationMin} min
                </p>
              </div>
              <CalendarCheck2 className="ml-auto h-5 w-5 text-primary" />
            </div>
          </Card>
          <div className="mt-4 flex w-full gap-2">
            <Button asChild variant="outline" size="lg" className="flex-1">
              <Link href="/me">View in Me</Link>
            </Button>
            <Button asChild size="lg" className="flex-1">
              <Link href="/">Back to Discover</Link>
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}

function StepDot({
  active,
  done,
  label,
}: {
  active: boolean;
  done: boolean;
  label: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs",
        active && "bg-primary/10 text-primary",
        done && !active && "text-foreground",
      )}
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          active || done ? "bg-primary" : "bg-muted-foreground/40",
        )}
      />
      {label}
    </span>
  );
}
