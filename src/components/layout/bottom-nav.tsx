"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Search, User, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/photos", icon: LayoutGrid, label: "Photos" },
  { href: "/people", icon: Users, label: "People" },
  { href: "/search", icon: Search, label: "Search" },
  { href: "/account", icon: User, label: "Account" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 mx-auto h-16 max-w-md border-t border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="grid h-full grid-cols-4">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 text-muted-foreground transition-colors hover:text-primary"
            >
              <item.icon
                className={cn("h-6 w-6", isActive && "text-primary")}
              />
              <span
                className={cn(
                  "text-xs font-medium",
                  isActive && "text-primary"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
