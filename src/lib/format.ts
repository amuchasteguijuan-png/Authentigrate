export function formatUsd(amount: number): string {
  return `$${amount.toFixed(0)}`;
}

export function formatRate(amount: number, perMin: number): string {
  return `$${amount.toFixed(0)} · ${perMin} min`;
}

const dayShort = new Intl.DateTimeFormat("en-US", { weekday: "short" });
const dayNum = new Intl.DateTimeFormat("en-US", { day: "numeric" });
const monthShort = new Intl.DateTimeFormat("en-US", { month: "short" });
const timeShort = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

export function formatDayShort(iso: string): string {
  return dayShort.format(new Date(iso));
}

export function formatDayNum(iso: string): string {
  return dayNum.format(new Date(iso));
}

export function formatMonth(iso: string): string {
  return monthShort.format(new Date(iso));
}

export function formatTime(iso: string): string {
  return timeShort.format(new Date(iso));
}

export function formatRelative(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diffDays = Math.round((now - then) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "today";
  if (diffDays === 1) return "yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.round(diffDays / 7)}w ago`;
  if (diffDays < 365) return `${Math.round(diffDays / 30)}mo ago`;
  return `${Math.round(diffDays / 365)}y ago`;
}

export function formatVideoDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
