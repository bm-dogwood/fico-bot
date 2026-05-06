// app/improve/improve-client.tsx
"use client";

import { useState } from "react";

type Tier = "+20" | "+50" | "+100";
type Play = {
  tier: Tier;
  title: string;
  effort: 1 | 2 | 3;
  time: string;
  lift: string;
  body: string;
};

const PLAYS: Play[] = [
  {
    tier: "+20",
    title: "Pay statement balance before it cuts",
    effort: 1,
    time: "1 cycle",
    lift: "+10 to +30",
    body: "Issuers report the statement balance, not the after-payment balance. Pay 2–3 days before the closing date so a low (or zero) balance reports — utilization drops without you spending less.",
  },
  {
    tier: "+20",
    title: "Request a credit limit increase",
    effort: 1,
    time: "1 minute",
    lift: "+5 to +25",
    body: "A higher limit, same balance = lower utilization. Use the issuer's app: most do a soft pull. Avoid bumping spend afterward.",
  },
  {
    tier: "+20",
    title: "Become an authorized user on a seasoned account",
    effort: 1,
    time: "1 cycle",
    lift: "+10 to +40",
    body: "Piggyback on a clean, old card from a parent or partner. Confirm the issuer reports authorized users (Amex and Chase do; Apple Card does not).",
  },
  {
    tier: "+50",
    title: "Pay down revolving below 9%",
    effort: 2,
    time: "1–2 cycles",
    lift: "+20 to +60",
    body: "The single highest-leverage move for thin or recently-damaged files. Target overall and per-card utilization under 9%.",
  },
  {
    tier: "+50",
    title: "Dispute every legitimate error",
    effort: 2,
    time: "30–45 days",
    lift: "+10 to +60",
    body: "Pull all three reports at AnnualCreditReport.com. Late marks reported in error, mixed files, and balance discrepancies are common — and removable. See the Dispute Lab.",
  },
  {
    tier: "+50",
    title: "Goodwill-letter a single isolated late payment",
    effort: 2,
    time: "30–60 days",
    lift: "+30 to +80",
    body: "If you have one late on an otherwise clean account, write the issuer a short, sincere goodwill request. Higher hit rate at credit unions and store cards than at megabanks.",
  },
  {
    tier: "+100",
    title: "Pay-for-delete on collections under $500",
    effort: 3,
    time: "60–90 days",
    lift: "+40 to +120",
    body: "Negotiate in writing: payment in exchange for full deletion (not just 'paid' notation). Get the agreement before sending money.",
  },
  {
    tier: "+100",
    title: "Add a Self / Credit Strong builder loan",
    effort: 3,
    time: "6–12 months",
    lift: "+30 to +90",
    body: "Synthetic installment account. Improves credit mix and adds positive payment history. Only worthwhile if you have <2 open accounts.",
  },
  {
    tier: "+100",
    title: "Time + boring perfection",
    effort: 3,
    time: "12+ months",
    lift: "+50 to +150",
    body: "On-time, every time. Utilization low. No new applications. The single most underrated growth strategy is patience.",
  },
];

const SEQUENCE = [
  {
    t: "Week 1",
    b: "Pull all three reports. Inventory accounts, balances, dates of first delinquency.",
  },
  {
    t: "Week 2",
    b: "File disputes for any error. Request CLIs on cards held >6 months.",
  },
  {
    t: "Month 2",
    b: "Pay statement balances early to drop reported utilization below 9%.",
  },
  {
    t: "Month 3",
    b: "Send goodwill letters for isolated lates. Negotiate pay-for-delete on small collections.",
  },
  {
    t: "Month 6",
    b: "If thin file, add a builder loan. Otherwise, sit on your hands.",
  },
  {
    t: "Month 12",
    b: "Re-pull. Compare. Most files lift 40–80 points if the plan was followed.",
  },
] as const;

export function ImproveClient() {
  const [tier, setTier] = useState<Tier | "all">("all");
  const filtered =
    tier === "all" ? PLAYS : PLAYS.filter((p) => p.tier === tier);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <header className="max-w-3xl">
        <div className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
          / PLAYBOOK
        </div>
        <h1 className="font-display text-6xl mt-2">Lift the score.</h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Tactical plays organized by ambition. Mix and stack — the +20 moves
          compound into +100 over a year.
        </p>
      </header>

      <div className="mt-10 inline-flex rounded-full border border-border p-1 bg-card/50">
        {(["all", "+20", "+50", "+100"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTier(t)}
            className={`px-5 h-9 text-sm rounded-full font-mono uppercase tracking-widest transition-colors ${
              tier === t
                ? "bg-gold text-[var(--ink)]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "all" ? "All Plays" : t}
          </button>
        ))}
      </div>

      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((p, i) => (
          <article
            key={i}
            className="rounded-2xl border border-border bg-card/50 p-6 hover:border-gold/60 transition-colors flex flex-col"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-3xl text-gold">{p.tier}</span>
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                PLAY {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="font-display text-xl mt-4">{p.title}</h3>
            <p className="text-sm text-muted-foreground mt-3 flex-1">
              {p.body}
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-3 pt-4 border-t border-border text-xs">
              <div>
                <dt className="text-muted-foreground font-mono">EFFORT</dt>
                <dd className="mt-1 flex gap-0.5">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={`w-2 h-3 rounded-sm ${
                        n <= p.effort ? "bg-gold" : "bg-secondary"
                      }`}
                    />
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground font-mono">TIME</dt>
                <dd className="mt-1 text-foreground">{p.time}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground font-mono">LIFT</dt>
                <dd className="mt-1 text-emerald-fico">{p.lift}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <section className="mt-20 rounded-3xl border border-border bg-card/40 p-10">
        <h3 className="font-display text-3xl">Sequencing matters.</h3>
        <ol className="mt-6 grid md:grid-cols-3 gap-6 list-none">
          {SEQUENCE.map((s) => (
            <li key={s.t} className="border-l-2 border-gold pl-4">
              <div className="font-mono text-xs text-gold">{s.t}</div>
              <div className="text-sm text-muted-foreground mt-2">{s.b}</div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
