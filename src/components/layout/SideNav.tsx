"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./navItems";

export function SideNav() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-6 hidden h-[calc(100dvh-3rem)] w-56 shrink-0 flex-col gap-2 rounded-3xl border border-border/60 bg-card p-4 shadow-sm md:flex">
      <Link href="/" className="mb-3 flex items-center gap-2 px-2 py-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Compass className="h-5 w-5" />
        </span>
        <span className="font-serif text-lg font-semibold">Authentigrate</span>
      </Link>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-full px-4 py-3 text-sm transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-secondary",
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-2xl bg-secondary p-4 text-xs text-muted-foreground">
        <p className="mb-1 font-semibold text-foreground">Demo mode</p>
        <p>All profiles and messages are local mocks for the PoC.</p>
      </div>
    </aside>
  );
}
