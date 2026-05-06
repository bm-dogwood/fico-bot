// app/cards/cards-client.tsx
"use client";

import { useState } from "react";
import { BANDS } from "@/lib/fico";

export type Card = {
  name: string;
  issuer: string;
  tier: "Poor" | "Fair" | "Good" | "Very Good" | "Exceptional";
  apr: string;
  fee: string;
  reward: string;
  perk: string;
  gradient: string;
};

const CARDS: Card[] = [
  {
    name: "Discover it Secured",
    issuer: "Discover",
    tier: "Poor",
    apr: "28.24% var",
    fee: "$0",
    reward: "2% gas/dining (cap)",
    perk: "Graduates to unsecured in 7 mo",
    gradient: "linear-gradient(135deg,#8b5e34,#3a2418)",
  },
  {
    name: "Capital One Platinum Secured",
    issuer: "Capital One",
    tier: "Poor",
    apr: "29.99%",
    fee: "$0",
    reward: "—",
    perk: "Deposit as low as $49",
    gradient: "linear-gradient(135deg,#1f2933,#0f1419)",
  },
  {
    name: "Petal 2 Visa",
    issuer: "Petal",
    tier: "Fair",
    apr: "18–32%",
    fee: "$0",
    reward: "1–1.5% cashback",
    perk: "Cashflow underwriting",
    gradient: "linear-gradient(135deg,#f7c873,#b88532)",
  },
  {
    name: "Capital One QuicksilverOne",
    issuer: "Capital One",
    tier: "Fair",
    apr: "29.99%",
    fee: "$39",
    reward: "1.5% flat",
    perk: "Auto credit-line review",
    gradient: "linear-gradient(135deg,#5b3a1d,#1a0f06)",
  },
  {
    name: "Wells Fargo Active Cash",
    issuer: "Wells Fargo",
    tier: "Good",
    apr: "20–30% var",
    fee: "$0",
    reward: "2% flat cashback",
    perk: "$200 SUB / 0% intro 15 mo",
    gradient: "linear-gradient(135deg,#7a1f1f,#2a0808)",
  },
  {
    name: "Chase Freedom Unlimited",
    issuer: "Chase",
    tier: "Good",
    apr: "20–29% var",
    fee: "$0",
    reward: "1.5–5% rotating",
    perk: "Pairs with Sapphire transfers",
    gradient: "linear-gradient(135deg,#1d3557,#0a1628)",
  },
  {
    name: "Chase Sapphire Preferred",
    issuer: "Chase",
    tier: "Very Good",
    apr: "21–28% var",
    fee: "$95",
    reward: "2–5x travel/dining",
    perk: "1.25x portal redemption",
    gradient: "linear-gradient(135deg,#0b3d91,#020a1f)",
  },
  {
    name: "Amex Gold",
    issuer: "American Express",
    tier: "Very Good",
    apr: "Pay-over-time",
    fee: "$325",
    reward: "4x dining/grocery",
    perk: "$120 dining + $120 Uber credits",
    gradient: "linear-gradient(135deg,#cda050,#7a5e26)",
  },
  {
    name: "Chase Sapphire Reserve",
    issuer: "Chase",
    tier: "Exceptional",
    apr: "22–29% var",
    fee: "$550",
    reward: "3–10x travel",
    perk: "Priority Pass + $300 travel",
    gradient: "linear-gradient(135deg,#0a2540,#000)",
  },
  {
    name: "Amex Platinum",
    issuer: "American Express",
    tier: "Exceptional",
    apr: "Pay-over-time",
    fee: "$695",
    reward: "5x flights/hotels",
    perk: "Centurion Lounges + $200 airline",
    gradient: "linear-gradient(135deg,#d8d8d8,#5c5c5c)",
  },
  {
    name: "Capital One Venture X",
    issuer: "Capital One",
    tier: "Exceptional",
    apr: "20–28% var",
    fee: "$395",
    reward: "2–10x travel",
    perk: "$300 portal + 10k anniv miles",
    gradient: "linear-gradient(135deg,#bfa05a,#3a2e15)",
  },
  {
    name: "U.S. Bank Altitude Reserve",
    issuer: "U.S. Bank",
    tier: "Exceptional",
    apr: "22–29% var",
    fee: "$400",
    reward: "3x mobile/travel",
    perk: "1.5x point redemption",
    gradient: "linear-gradient(135deg,#1c1c1c,#000)",
  },
];

export function CardsClient() {
  const [tier, setTier] = useState<string>("all");
  const filtered =
    tier === "all" ? CARDS : CARDS.filter((c) => c.tier === tier);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <header className="max-w-3xl">
        <div className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
          / MATCHER
        </div>
        <h1 className="font-display text-6xl mt-2">
          Cards calibrated to tier.
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Approval is probabilistic, not deterministic. These are reasonable
          matches by issuer published guidance — not a guarantee.
        </p>
      </header>

      <div className="mt-10 flex flex-wrap gap-2">
        <button
          onClick={() => setTier("all")}
          className={`px-4 h-9 rounded-full text-sm font-mono uppercase tracking-widest border transition-colors ${
            tier === "all"
              ? "bg-gold text-[var(--ink)] border-transparent"
              : "border-border text-muted-foreground hover:text-foreground"
          }`}
        >
          All Tiers
        </button>
        {BANDS.map((b) => (
          <button
            key={b.name}
            onClick={() => setTier(b.name)}
            className={`px-4 h-9 rounded-full text-sm font-mono uppercase tracking-widest border transition-colors ${
              tier === b.name
                ? "bg-gold text-[var(--ink)] border-transparent"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            <span
              className="w-2 h-2 rounded-full inline-block mr-2 align-middle"
              style={{ background: b.color }}
            />
            {b.name}
          </button>
        ))}
      </div>

      <div className="mt-10 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((c, i) => (
          <article
            key={i}
            className="group rounded-2xl border border-border bg-card/50 p-6 hover:border-gold/60 transition-colors"
          >
            <div
              className="relative aspect-[1.586/1] rounded-xl overflow-hidden shadow-card"
              style={{ background: c.gradient }}
            >
              <div className="absolute inset-0 scanline opacity-40" />
              <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] tracking-widest opacity-80">
                    {c.issuer.toUpperCase()}
                  </span>
                  <span className="w-9 h-7 rounded bg-white/20 backdrop-blur" />
                </div>
                <div>
                  <div className="font-display text-xl leading-tight">
                    {c.name}
                  </div>
                  <div className="font-mono text-[11px] tracking-widest opacity-80 mt-2">
                    •••• 0850
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <Field k="Tier" v={c.tier} />
              <Field k="Annual fee" v={c.fee} />
              <Field k="APR" v={c.apr} />
              <Field k="Rewards" v={c.reward} />
            </div>
            <p className="mt-4 text-sm text-muted-foreground border-t border-border pt-4">
              {c.perk}
            </p>
          </article>
        ))}
      </div>

      <p className="mt-12 text-xs text-muted-foreground font-mono">
        DISCLAIMER · Card terms shift constantly. Confirm directly with the
        issuer before applying. FICO.BOT receives no compensation from any bank
        listed.
      </p>
    </div>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] tracking-widest text-muted-foreground">
        {k.toUpperCase()}
      </div>
      <div className="text-foreground mt-1">{v}</div>
    </div>
  );
}
