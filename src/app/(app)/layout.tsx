import { BottomNav } from "@/components/layout/bottom-nav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background">
      <main className="mx-auto min-h-screen max-w-md border-x border-border/50">
        <div className="relative flex h-full flex-col">
          <div className="flex-1 pb-20">{children}</div>
          <BottomNav />
        </div>
      </main>
    </div>
  );
}
