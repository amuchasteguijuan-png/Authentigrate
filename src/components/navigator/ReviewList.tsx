import { Star } from "lucide-react";
import { REVIEWS_BY_ID } from "@/data/reviews";
import { formatRelative } from "@/lib/format";

export function ReviewList({ reviewIds }: { reviewIds: string[] }) {
  if (!reviewIds.length) {
    return (
      <p className="text-sm text-muted-foreground">
        No reviews yet — be the first.
      </p>
    );
  }
  return (
    <ul className="flex flex-col gap-4">
      {reviewIds.map((id) => {
        const r = REVIEWS_BY_ID[id];
        if (!r) return null;
        return (
          <li
            key={r.id}
            className="rounded-2xl border border-border/60 bg-card p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{r.authorName}</p>
                <p className="text-xs text-muted-foreground">
                  {r.authorLocation} · {formatRelative(r.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < r.rating
                        ? "fill-terracotta text-terracotta"
                        : "text-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {r.body}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
