import Link from "next/link";
import { Bell, Compass } from "lucide-react";

export function TopBar() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border/60 bg-background/80 px-4 py-3 backdrop-blur md:rounded-t-3xl md:bg-card">
      <Link href="/" className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Compass className="h-5 w-5" />
        </span>
        <span className="font-serif text-lg font-semibold tracking-tight">
          Authentigrate
        </span>
      </Link>
      <button
        type="button"
        aria-label="Notifications"
        className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary"
      >
        <Bell className="h-5 w-5" />
        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-terracotta" />
      </button>
    </header>
  );
}
