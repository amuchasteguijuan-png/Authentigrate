import { cn } from "@/lib/utils";

export function PriceTag({
  amountUsd,
  minutes,
  className,
}: {
  amountUsd: number;
  minutes: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-baseline gap-1 rounded-full bg-terracotta/10 px-3 py-1 text-terracotta",
        className,
      )}
    >
      <span className="text-base font-semibold">${amountUsd}</span>
      <span className="text-xs opacity-80">/ {minutes} min</span>
    </div>
  );
}
