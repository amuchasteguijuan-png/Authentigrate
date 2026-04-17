import Image from "next/image";
import Link from "next/link";
import { CalendarClock, Crown, Heart, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CURRENT_USER } from "@/data/currentUser";
import { NAVIGATOR_BY_ID } from "@/data/navigators";
import { formatTime, formatDayShort, formatDayNum, formatMonth } from "@/lib/format";

export default function MePage() {
  const me = CURRENT_USER;
  const saved = [NAVIGATOR_BY_ID["n1"], NAVIGATOR_BY_ID["n6"]].filter(Boolean);
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6 md:max-w-none md:px-8">
      <header className="flex items-center gap-4">
        <Image
          src={me.avatarUrl}
          alt={me.name}
          width={72}
          height={72}
          className="h-[72px] w-[72px] rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-semibold leading-tight">{me.name}</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {me.fromCountry.flag} {me.fromCountry.name} → {me.livesInCountry.flag}{" "}
            {me.livesInCountry.name}
          </p>
          <Badge variant="muted" className="mt-2">
            {me.plan}
          </Badge>
        </div>
        <button
          type="button"
          aria-label="Settings"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary"
        >
          <Settings className="h-5 w-5" />
        </button>
      </header>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">Upcoming sessions</h2>
        {me.upcomingSessions.length === 0 ? (
          <Card className="p-5 text-sm text-muted-foreground">
            No sessions booked yet.
          </Card>
        ) : (
          <ul className="flex flex-col gap-3">
            {me.upcomingSessions.map((s) => {
              const nav = NAVIGATOR_BY_ID[s.navigatorId];
              if (!nav) return null;
              return (
                <li key={s.id}>
                  <Card className="flex items-center gap-4 p-4">
                    <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <span className="text-[10px] font-medium uppercase tracking-wide">
                        {formatMonth(s.startsAt)}
                      </span>
                      <span className="text-xl font-semibold leading-tight">
                        {formatDayNum(s.startsAt)}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">{nav.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {formatDayShort(s.startsAt)} · {formatTime(s.startsAt)} ·{" "}
                        {nav.sessionLengthMin} min
                      </p>
                      <p className="mt-1 line-clamp-1 text-sm text-foreground/80">
                        {s.topic}
                      </p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/navigator/${nav.id}`}>View</Link>
                    </Button>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Saved navigators</h2>
          <Link
            href="/"
            className="text-sm text-primary underline-offset-4 hover:underline"
          >
            Browse more
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {saved.map((n) => (
            <li key={n.id}>
              <Link href={`/navigator/${n.id}`}>
                <Card className="flex items-center gap-3 p-3 transition-shadow hover:shadow-md">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-muted">
                    <Image
                      src={n.photoUrl}
                      alt={n.name}
                      fill
                      sizes="60px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{n.name}</p>
                    <p className="line-clamp-1 text-xs text-muted-foreground">
                      {n.tagline}
                    </p>
                  </div>
                  <Heart className="h-4 w-4 fill-terracotta text-terracotta" />
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <Card className="relative overflow-hidden bg-primary text-primary-foreground">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary-foreground/10" />
          <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-primary-foreground/10" />
          <div className="relative p-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/15 px-2.5 py-1 text-xs">
              <Crown className="h-3.5 w-3.5" />
              Premium
            </div>
            <h3 className="mt-3 text-xl font-semibold">
              Unlimited AI Navigator & 10% off sessions.
            </h3>
            <p className="mt-1 text-sm opacity-90">
              For $19/month, go deeper with your AI companion and save on every
              session you book.
            </p>
            <Button variant="accent" size="lg" className="mt-4">
              <CalendarClock className="h-4 w-4" />
              Start 7-day trial
            </Button>
          </div>
        </Card>
      </section>

      <p className="mt-8 text-center text-xs text-muted-foreground">
        This is a proof of concept. All data is local and resets on refresh.
      </p>
    </div>
  );
}
