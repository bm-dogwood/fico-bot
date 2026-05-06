"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ScoreDial } from "@/components/ScoreDial";
import { Ticker } from "@/components/Ticker";
import { BANDS, FACTORS } from "@/lib/fico";
import heroImg from "@/public/hero.jpeg";
import type { Metadata } from "next";

export default function Home() {
  const [score, setScore] = useState(580);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const seq = [580, 642, 698, 740, 781, 802, 818];
    let i = 0;
    const tick = () => {
      setScore(seq[i % seq.length]);
      i++;
      t = setTimeout(tick, 1800);
    };
    t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden grain-overlay min-h-[100vh]">
        <div className="absolute inset-0 bg-grand" />

        {/* Massive 850 watermark */}
        <div
          aria-hidden
          className="absolute -top-10 left-1/2 -translate-x-1/2 select-none pointer-events-none"
        >
          <div className="stencil-850 text-[42vw] leading-none">850</div>
        </div>

        {/* Vertical guide rails */}
        <div className="hidden md:block absolute top-0 bottom-0 left-[12%] hairline-v opacity-60" />
        <div className="hidden md:block absolute top-0 bottom-0 right-[12%] hairline-v opacity-60" />

        {/* Top status bar */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-6 flex items-center justify-between font-mono text-[10px] tracking-[0.3em] text-gold/70">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-gold pulse-dot" />
            FICO.BOT · LIVE
          </div>
          <div className="hidden md:flex items-center gap-6">
            <span>LAT 40.7128° N</span>
            <span>LON 74.0060° W</span>
            <span>
              {new Date()
                .toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "2-digit",
                })
                .toUpperCase()}
            </span>
          </div>
          <div>№ 003 / 850</div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 grid lg:grid-cols-12 gap-12 items-center">
          {/* LEFT — editorial column */}
          <div className="lg:col-span-7 reveal-up">
            <div className="text-[10px] font-mono tracking-[0.4em] text-gold/80 ornament inline-block">
              VOLUME I · A FIELD GUIDE TO CREDIT
            </div>

            <h1 className="mt-10 font-display leading-[0.86] tracking-[-0.04em] font-light">
              <span className="block text-foreground/90 text-[clamp(3rem,9vw,8.5rem)]">
                Three
              </span>
              <span className="block italic gold-text text-[clamp(3rem,9vw,8.5rem)]">
                hundred
              </span>
              <span className="block text-foreground/90 text-[clamp(3rem,9vw,8.5rem)]">
                to <span className="italic gold-text">eight-fifty.</span>
              </span>
            </h1>

            <div className="mt-10 flex items-start gap-6 max-w-2xl">
              <div className="hairline-v h-24 mt-2" />
              <p className="text-lg text-muted-foreground leading-relaxed">
                A workshop for the chronically under-explained number that
                decides rents, rates, and reputations. Model the move{" "}
                <em className="text-gold not-italic">before</em> the lender
                does.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-4 items-center">
              <Link
                href="/simulator"
                className="group relative px-8 h-14 inline-flex items-center rounded-none bg-gold text-[var(--ink)] font-medium tracking-[0.15em] text-sm hover:opacity-90 shadow-glow"
              >
                <span>OPEN THE SIMULATOR</span>
                <span className="ml-4 font-mono">↗</span>
              </Link>
              <Link
                href="/ranges"
                className="px-8 h-14 inline-flex items-center rounded-none border border-gold/40 text-gold tracking-[0.15em] text-sm hover:bg-gold/10 transition-colors"
              >
                READ THE ATLAS
              </Link>
            </div>

            <dl className="mt-16 grid grid-cols-3 gap-8 max-w-xl">
              {[
                { k: "550", v: "point spectrum" },
                { k: "05", v: "weighted factors" },
                { k: "717", v: "U.S. median" },
              ].map((s) => (
                <div key={s.v} className="border-t border-gold/30 pt-4">
                  <dt className="font-display text-5xl gold-text font-light tabular-nums">
                    {s.k}
                  </dt>
                  <dd className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-3">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* RIGHT — observatory */}
          <div className="lg:col-span-5 reveal-up">
            <div className="relative aspect-square max-w-[460px] mx-auto">
              {/* Pulse rings */}
              <div className="absolute inset-0 rounded-full border border-gold/30 pulse-ring" />
              <div
                className="absolute inset-0 rounded-full border border-gold/20 pulse-ring"
                style={{ animationDelay: "1.3s" }}
              />
              <div
                className="absolute inset-0 rounded-full border border-emerald-fico/20 pulse-ring"
                style={{ animationDelay: "2.6s" }}
              />

              {/* Conic crest */}
              <div className="absolute -inset-6 rounded-full crest-ring opacity-25 spin-slow" />

              {/* Inner emerald glow */}
              <div className="absolute inset-8 rounded-full bg-emerald-grad blur-3xl opacity-20" />

              {/* Card */}
              <div className="absolute inset-4 rounded-full border border-gold/30 bg-[oklch(0.10_0.025_158/0.85)] backdrop-blur-md grid place-items-center">
                {/* Tick crown */}
                <svg
                  viewBox="0 0 200 200"
                  className="absolute inset-0 w-full h-full"
                >
                  {Array.from({ length: 60 }).map((_, i) => {
                    const a = (i / 60) * Math.PI * 2;
                    const long = i % 5 === 0;
                    const r1 = long ? 86 : 90;
                    const r2 = 94;
                    return (
                      <line
                        key={i}
                        x1={100 + Math.cos(a) * r1}
                        y1={100 + Math.sin(a) * r1}
                        x2={100 + Math.cos(a) * r2}
                        y2={100 + Math.sin(a) * r2}
                        stroke={
                          long ? "var(--gold)" : "oklch(0.78 0.14 90 / 0.4)"
                        }
                        strokeWidth={long ? 1.2 : 0.6}
                      />
                    );
                  })}
                </svg>
                <ScoreDial score={score} size={300} />
              </div>

              {/* Corner labels */}
              <div className="absolute -top-2 -left-2 text-[9px] font-mono tracking-[0.3em] text-gold/70">
                ◤ 300
              </div>
              <div className="absolute -top-2 -right-2 text-[9px] font-mono tracking-[0.3em] text-gold/70">
                850 ◥
              </div>
              <div className="absolute -bottom-2 -left-2 text-[9px] font-mono tracking-[0.3em] text-gold/70">
                ◣ FICO®
              </div>
              <div className="absolute -bottom-2 -right-2 text-[9px] font-mono tracking-[0.3em] text-gold/70">
                LIVE ◢
              </div>
            </div>

            {/* Vertical marquee column */}
            <div className="mt-10 grid grid-cols-2 gap-4 max-w-[460px] mx-auto">
              <div className="border border-gold/20 rounded-none p-4 bg-[oklch(0.10_0.025_158/0.6)] h-32 overflow-hidden relative">
                <div className="text-[9px] font-mono tracking-[0.3em] text-gold/70 mb-2">
                  BENCHMARKS
                </div>
                <div className="marquee-v space-y-2 text-xs text-muted-foreground">
                  {[
                    ...[
                      "AVG 717",
                      "TOP 800+",
                      "21% EXCEPTIONAL",
                      "UTIL <10%",
                      "INQUIRY −5",
                      "CHARGE-OFF 7Y",
                    ],
                    ...[
                      "AVG 717",
                      "TOP 800+",
                      "21% EXCEPTIONAL",
                      "UTIL <10%",
                      "INQUIRY −5",
                      "CHARGE-OFF 7Y",
                    ],
                  ].map((t, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-gold" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
              <div className="border border-gold/20 rounded-none p-4 bg-[oklch(0.10_0.025_158/0.6)] h-32">
                <div className="text-[9px] font-mono tracking-[0.3em] text-gold/70 mb-2">
                  FACTORS
                </div>
                <div className="space-y-1.5">
                  {[
                    ["PAYMENT", 35],
                    ["UTIL", 30],
                    ["AGE", 15],
                    ["MIX", 10],
                    ["NEW", 10],
                  ].map(([n, w]) => (
                    <div
                      key={n as string}
                      className="flex items-center gap-2 text-[10px] font-mono"
                    >
                      <span className="w-14 text-muted-foreground">{n}</span>
                      <div className="flex-1 h-px bg-gold/20 relative">
                        <div
                          className="absolute inset-y-[-1px] left-0 bg-gold"
                          style={{
                            width: `${(w as number) * 2.5}%`,
                            height: 3,
                          }}
                        />
                      </div>
                      <span className="text-gold tabular-nums w-6 text-right">
                        {w}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom hairline + scroll cue */}
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="hairline-h opacity-50" />
          <div className="flex items-center justify-between py-4 font-mono text-[10px] tracking-[0.3em] text-gold/60">
            <span>SCROLL · TO ENTER THE WORKSHOP</span>
            <span className="animate-bounce">↓</span>
            <span>VOL. I — CH. 01</span>
          </div>
        </div>
        <Ticker />
      </section>

      {/* MODULES */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <div className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
              / 01 — THE TOOLKIT
            </div>
            <h2 className="font-display text-5xl mt-2">
              Six rooms in the workshop.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Each module is a focused page. Open one, leave the others quiet.
            Nothing buried in tabs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((m, i) => (
            <Link
              key={m.to}
              href={m.to}
              className="group relative rounded-2xl border border-border bg-card/50 backdrop-blur p-6 hover:border-gold transition-all hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                  /{String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xs uppercase tracking-widest text-emerald-fico">
                  {m.tag}
                </span>
              </div>
              <h3 className="font-display text-2xl mt-6">{m.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 min-h-[60px]">
                {m.desc}
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm">
                <span className="text-foreground group-hover:text-gold transition-colors">
                  Enter
                </span>
                <span className="font-mono">→</span>
              </div>
              <m.Glyph />
            </Link>
          ))}
        </div>
      </section>

      {/* SPECTRUM */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
          / 02 — THE SPECTRUM
        </div>
        <h2 className="font-display text-5xl mt-2 mb-10">
          300 to 850, demystified.
        </h2>
        <div className="rounded-3xl border border-border bg-card/40 p-8 shadow-card">
          <div className="relative h-3 rounded-full overflow-hidden flex">
            {BANDS.map((b) => (
              <div
                key={b.name}
                title={b.name}
                style={{
                  background: b.color,
                  width: `${((b.max - b.min + 1) / 551) * 100}%`,
                }}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            {BANDS.map((b) => (
              <div
                key={b.name}
                className="border-l-2 pl-4"
                style={{ borderColor: b.color }}
              >
                <div className="font-mono text-xs text-muted-foreground">
                  {b.min}–{b.max}
                </div>
                <div
                  className="font-display text-xl mt-1"
                  style={{ color: b.color }}
                >
                  {b.name}
                </div>
                <p className="text-xs text-muted-foreground mt-2">{b.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WEIGHTING */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
              / 03 — THE PHYSICS
            </div>
            <h2 className="font-display text-5xl mt-2">
              Five forces, unevenly weighted.
            </h2>
            <p className="mt-6 text-muted-foreground">
              Treat your score like an engine. Each factor is a piston with
              different displacement. Spend your effort where the math earns you
              the most.
            </p>
            <Link
              href="/improve"
              className="inline-flex mt-8 px-5 h-11 items-center rounded-md border border-gold text-gold hover:bg-gold hover:text-[var(--ink)] transition-colors"
            >
              Read the Boost Playbook
            </Link>
          </div>
          <div className="space-y-3">
            {FACTORS.map((f) => (
              <div
                key={f.key}
                className="rounded-xl border border-border bg-card/50 p-4"
              >
                <div className="flex justify-between font-display text-xl">
                  <span>{f.name}</span>
                  <span className="text-gold tabular-nums">{f.weight}%</span>
                </div>
                <div className="mt-3 h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold"
                    style={{ width: `${f.weight * 2.5}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="relative rounded-3xl border border-border overflow-hidden bg-card/50 p-12 md:p-16 scanline">
          <div
            className="absolute inset-0 bg-hero opacity-60"
            style={{
              backgroundImage: `url(${heroImg.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-5xl">
              Stop guessing. Start modeling.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Run a what-if before you call the lender. The simulator is built
              for chronic over-thinkers.
            </p>
            <Link
              href="/simulator"
              className="inline-flex mt-8 px-6 h-12 items-center rounded-md bg-gold text-[var(--ink)] font-semibold shadow-glow hover:opacity-90"
            >
              Launch Simulator →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const modules = [
  {
    to: "/ranges" as const,
    tag: "ATLAS",
    title: "Score Range Atlas",
    desc: "Walk the 300–850 spectrum. Approval odds, APR ranges, and what each tier actually unlocks.",
    Glyph: () => (
      <svg
        viewBox="0 0 100 40"
        className="absolute right-4 bottom-4 w-24 opacity-50 group-hover:opacity-100 transition-opacity"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={i * 20 + 2}
            y={32 - i * 6}
            width={16}
            height={i * 6 + 6}
            fill="var(--gold)"
            opacity={0.4 + i * 0.12}
          />
        ))}
      </svg>
    ),
  },
  {
    to: "/simulator" as const,
    tag: "WHAT-IF",
    title: "What-If Simulator",
    desc: "Pay down a card. Open new credit. Close the oldest account. Watch the model react.",
    Glyph: () => (
      <svg
        viewBox="0 0 100 40"
        className="absolute right-4 bottom-4 w-24 opacity-50 group-hover:opacity-100"
      >
        <polyline
          points="0,30 20,22 40,26 60,12 80,16 100,4"
          fill="none"
          stroke="var(--emerald)"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    to: "/improve" as const,
    tag: "PLAYBOOK",
    title: "Boost by X Points",
    desc: "Tactical plays for +20, +50, +100 points — ranked by effort and elapsed time.",
    Glyph: () => (
      <svg
        viewBox="0 0 40 40"
        className="absolute right-4 bottom-4 w-12 opacity-50 group-hover:opacity-100"
      >
        <path
          d="M20 4 L26 22 L36 22 L28 28 L31 38 L20 32 L9 38 L12 28 L4 22 L14 22 Z"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    to: "/cards" as const,
    tag: "MATCH",
    title: "Card Matcher",
    desc: "Filter the issuer landscape by your tier. From secured starters to titanium metal slabs.",
    Glyph: () => (
      <svg
        viewBox="0 0 60 40"
        className="absolute right-4 bottom-4 w-16 opacity-50 group-hover:opacity-100"
      >
        <rect
          x="2"
          y="6"
          width="34"
          height="22"
          rx="3"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.5"
        />
        <rect
          x="14"
          y="14"
          width="34"
          height="22"
          rx="3"
          fill="none"
          stroke="var(--emerald)"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    to: "/disputes" as const,
    tag: "LAB",
    title: "Dispute Lab",
    desc: "Templated FCRA letters for late-pays, mixed files, identity errors. Ready in 90 seconds.",
    Glyph: () => (
      <svg
        viewBox="0 0 40 40"
        className="absolute right-4 bottom-4 w-12 opacity-50 group-hover:opacity-100"
      >
        <rect
          x="6"
          y="4"
          width="28"
          height="32"
          fill="none"
          stroke="var(--emerald)"
          strokeWidth="1.5"
        />
        <line x1="10" y1="12" x2="30" y2="12" stroke="var(--emerald)" />
        <line x1="10" y1="18" x2="30" y2="18" stroke="var(--emerald)" />
        <line x1="10" y1="24" x2="22" y2="24" stroke="var(--emerald)" />
      </svg>
    ),
  },
  {
    to: "/glossary" as const,
    tag: "GLOSSARY",
    title: "Vocabulary",
    desc: "FICO 8 vs FICO 9 vs VantageScore. Hard pulls, soft pulls, AAoA, and other acronyms decoded.",
    Glyph: () => (
      <svg
        viewBox="0 0 40 40"
        className="absolute right-4 bottom-4 w-12 opacity-50 group-hover:opacity-100"
      >
        <circle
          cx="20"
          cy="20"
          r="14"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.5"
        />
        <text
          x="20"
          y="26"
          textAnchor="middle"
          fontSize="14"
          fill="var(--gold)"
          fontFamily="serif"
        >
          A
        </text>
      </svg>
    ),
  },
];
