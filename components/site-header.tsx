// components/layout/site-header.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/ranges", label: "Score Ranges" },
  { href: "/simulator", label: "Simulator" },
  { href: "/improve", label: "Boost Playbook" },
  { href: "/cards", label: "Card Matcher" },
  { href: "/disputes", label: "Dispute Lab" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="relative w-9 h-9 rounded-md bg-emerald-grad shadow-glow grid place-items-center">
            <span className="font-display font-extrabold text-[var(--ink)]">
              F
            </span>
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[var(--gold)] pulse-dot" />
          </span>
          <span className="font-display text-lg tracking-tight">
            FICO<span className="text-emerald-fico">.</span>BOT
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => {
            const isActive =
              n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);

            return (
              <Link
                key={n.href}
                href={n.href}
                className={`px-3 py-2 text-sm rounded-md transition-colors ${
                  isActive
                    ? "text-foreground bg-secondary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/simulator"
          className="hidden sm:inline-flex items-center gap-2 px-4 h-9 rounded-md bg-gold text-[var(--ink)] text-sm font-semibold hover:opacity-90"
        >
          Run Simulator
        </Link>
      </div>
    </header>
  );
}
