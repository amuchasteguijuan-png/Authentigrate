import { NavigatorCard } from "@/components/navigator/NavigatorCard";
import { NAVIGATORS } from "@/data/navigators";
import { Sparkles } from "lucide-react";

export default function DiscoverPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6 md:max-w-none md:px-8">
      <div className="mb-6 flex flex-col gap-2">
        <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          14 Cultural Navigators available
        </div>
        <h1 className="text-3xl font-semibold leading-tight md:text-4xl">
          Find someone who's done it before you.
        </h1>
        <p className="text-sm text-muted-foreground md:text-base">
          Licensed coaches and therapists who've lived the move you're living.
          Browse, save, and book a session that fits.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {NAVIGATORS.map((n) => (
          <NavigatorCard key={n.id} navigator={n} />
        ))}
      </div>
    </div>
  );
}
