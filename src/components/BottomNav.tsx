"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Compass, User } from "lucide-react";

const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/explore", icon: Compass, label: "Explore" },
  { href: "/search", icon: Search, label: "Search" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const pathname = usePathname();

  if (pathname.startsWith("/watch/")) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 glass-effect border-t border-border/50">
      <div className="flex items-center justify-around py-2 pb-safe max-w-lg mx-auto">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-0.5 px-4 py-1"
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.5}
                className={`w-5 h-5 ${isActive ? "text-primary fill-primary" : "text-muted-foreground"}`}
              />
              <span
                className={`text-[10px] font-body ${isActive ? "text-primary font-medium" : "text-muted-foreground"}`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
