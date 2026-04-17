import { Sparkles } from "lucide-react";
import { SUGGESTED_PROMPTS } from "@/data/chatResponses";

interface Props {
  onPick: (prompt: string) => void;
}

export function SuggestedPrompts({ onPick }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5" />
        Try starting with
      </div>
      <div className="flex flex-wrap gap-2">
        {SUGGESTED_PROMPTS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPick(p)}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-sm transition-colors hover:bg-secondary"
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
