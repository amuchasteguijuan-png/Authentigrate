import { Languages } from "lucide-react";

export function LanguagePills({ languages }: { languages: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
      <Languages className="h-3.5 w-3.5" />
      {languages.map((l, i) => (
        <span key={l}>
          {l}
          {i < languages.length - 1 && <span className="ml-1.5">·</span>}
        </span>
      ))}
    </div>
  );
}
