"use client";

import { useState } from "react";
import { BANDS } from "@/lib/fico";

function mortgageNote(min: number) {
  if (min >= 800) return "best pricing tier";
  if (min >= 740) return "second-best pricing";
  if (min >= 670) return "conventional with markup";
  if (min >= 580) return "FHA territory";
  return "manual underwriting only";
}

function share(name: string) {
  return (
    (
      {
        Poor: 16,
        Fair: 17,
        Good: 21,
        "Very Good": 25,
        Exceptional: 21,
      } as Record<string, number>
    )[name] ?? 0
  );
}

export default function RangesPage() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <header className="max-w-3xl">
        <div className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
          / ATLAS
        </div>
        <h1 className="font-display text-6xl mt-2">The 550-point spectrum.</h1>
        <p className="mt-4 text-muted-foreground text-lg">
          FICO compresses your financial reputation into one number between 300
          and 850. Here is what each band actually means in the wild.
        </p>
      </header>

      {/* Spectrum bar */}
      <div className="mt-14 rounded-3xl border border-border bg-card/40 p-8 shadow-card">
        <div className="relative h-12 rounded-xl overflow-hidden flex">
          {BANDS.map((b, i) => (
            <button
              key={b.name}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="relative group transition-all hover:flex-[1.4]"
              style={{ background: b.color, flex: b.max - b.min + 1 }}
            >
              <span className="absolute inset-0 grid place-items-center text-[var(--ink)] font-mono text-xs font-bold opacity-0 group-hover:opacity-100">
                {b.min}–{b.max}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-3 flex justify-between font-mono text-xs text-muted-foreground">
          <span>300</span>
          <span>500</span>
          <span>670</span>
          <span>740</span>
          <span>850</span>
        </div>
        <div className="mt-6 min-h-[64px] text-sm">
          {hover !== null ? (
            <p style={{ color: BANDS[hover].color }}>
              <strong>{BANDS[hover].name}</strong>{" "}
              <span className="text-muted-foreground">
                — {BANDS[hover].blurb}
              </span>
            </p>
          ) : (
            <p className="text-muted-foreground">
              Hover a band. The scale is non-linear in consequence — the leap
              from 660 to 720 buys more than 800 to 850.
            </p>
          )}
        </div>
      </div>

      {/* Cards per band */}
      <div className="mt-16 grid gap-6">
        {BANDS.map((b, i) => (
          <article
            key={b.name}
            className="grid md:grid-cols-12 gap-6 rounded-2xl border border-border bg-card/50 p-8 hover:border-gold/60 transition-colors"
          >
            <div className="md:col-span-3 flex md:flex-col items-baseline justify-between gap-3">
              <span className="font-mono text-xs text-muted-foreground">
                /{String(i + 1).padStart(2, "0")}
              </span>
              <div className="font-display text-5xl" style={{ color: b.color }}>
                {b.name}
              </div>
              <div className="font-mono tabular-nums text-foreground">
                {b.min}–{b.max}
              </div>
            </div>
            <div className="md:col-span-6 text-muted-foreground">
              <p className="text-foreground text-lg">{b.blurb}</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-emerald-fico mt-1">
                    →
                  </span>{" "}
                  Auto loan APR: {b.apr}
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-emerald-fico mt-1">
                    →
                  </span>{" "}
                  Approval odds on prime cards: {b.approval}
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-emerald-fico mt-1">
                    →
                  </span>{" "}
                  Mortgage tier: {mortgageNote(b.min)}
                </li>
              </ul>
            </div>
            <div className="md:col-span-3 flex items-end">
              <div className="w-full">
                <div className="text-xs font-mono text-muted-foreground mb-2">
                  POPULATION SHARE
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full"
                    style={{
                      width: `${share(b.name)}%`,
                      background: b.color,
                    }}
                  />
                </div>
                <div
                  className="font-display text-2xl mt-2"
                  style={{ color: b.color }}
                >
                  {share(b.name)}%
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-20 grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border bg-card/40 p-8">
          <h3 className="font-display text-3xl">FICO 8 vs FICO 9</h3>
          <p className="mt-3 text-muted-foreground">
            FICO 9 forgives paid-off collections and weighs medical debt more
            gently. Most credit cards still pull FICO 8. Mortgage underwriters
            often pull older models — FICO 2, 4, and 5 — depending on bureau.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card/40 p-8">
          <h3 className="font-display text-3xl">FICO vs VantageScore</h3>
          <p className="mt-3 text-muted-foreground">
            VantageScore is the bureau-built rival. Same 300–850 range, similar
            bands, different math. Free apps like Credit Karma show VantageScore
            — your lender almost certainly uses FICO.
          </p>
        </div>
      </section>
    </div>
  );
}
