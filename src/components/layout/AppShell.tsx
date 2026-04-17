import { BottomNav } from "./BottomNav";
import { SideNav } from "./SideNav";
import { TopBar } from "./TopBar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl md:gap-6 md:px-6 md:py-6">
      <SideNav />
      <div className="flex min-w-0 flex-1 flex-col md:rounded-3xl md:border md:border-border/60 md:bg-card md:shadow-sm md:overflow-hidden">
        <TopBar />
        <main className="flex-1 pb-24 md:pb-6">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}
