// app/simulator/simulator-client.tsx
"use client";

import { useMemo, useState } from "react";
import { ScoreDial } from "@/components/ScoreDial";
import { bandFor } from "@/lib/fico";

type State = {
  base: number;
  util: number;
  payOff: number;
  newCard: boolean;
  newLoan: boolean;
  closeOld: boolean;
  hardInquiries: number;
  ageBoost: number;
  latePayment: boolean;
  collection: boolean;
};

const DEFAULT: State = {
  base: 680,
  util: 45,
  payOff: 0,
  newCard: false,
  newLoan: false,
  closeOld: false,
  hardInquiries: 0,
  ageBoost: 0,
  latePayment: false,
  collection: false,
};

function project(s: State): {
  score: number;
  deltas: { label: string; delta: number }[];
} {
  let score = s.base;
  const deltas: { label: string; delta: number }[] = [];

  const targetUtil = Math.max(0, s.util - s.payOff);
  let utilPts = 0;
  if (targetUtil < s.util) {
    if (targetUtil <= 9) utilPts = 60;
    else if (targetUtil <= 29) utilPts = 35;
    else if (targetUtil <= 49) utilPts = 15;
    else utilPts = 5;
    utilPts = Math.round(utilPts * Math.min(1, (s.util - targetUtil) / 30));
    if (utilPts) {
      score += utilPts;
      deltas.push({
        label: `Lower utilization to ${targetUtil}%`,
        delta: utilPts,
      });
    }
  }
  if (s.newCard) {
    score -= 8;
    deltas.push({ label: "Open a new credit card", delta: -8 });
  }
  if (s.newLoan) {
    score -= 12;
    deltas.push({ label: "Open a new auto loan", delta: -12 });
  }
  if (s.closeOld) {
    score -= 18;
    deltas.push({ label: "Close oldest account", delta: -18 });
  }
  if (s.hardInquiries) {
    const d = -Math.min(25, s.hardInquiries * 5);
    score += d;
    deltas.push({
      label: `${s.hardInquiries} extra hard inquiries`,
      delta: d,
    });
  }
  if (s.ageBoost) {
    const d = Math.round(s.ageBoost * 1.2);
    score += d;
    deltas.push({ label: `+${s.ageBoost} months credit age`, delta: d });
  }
  if (s.latePayment) {
    score -= 90;
    deltas.push({ label: "30-day late payment", delta: -90 });
  }
  if (s.collection) {
    score -= 110;
    deltas.push({ label: "New collection account", delta: -110 });
  }

  score = Math.max(300, Math.min(850, score));
  return { score, deltas };
}

export function SimulatorClient() {
  const [s, setS] = useState<State>(DEFAULT);
  const { score, deltas } = useMemo(() => project(s), [s]);
  const change = score - s.base;
  const band = bandFor(score);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <header className="max-w-3xl">
        <div className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
          / SIMULATOR
        </div>
        <h1 className="font-display text-6xl mt-2">Pull the levers.</h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Estimates use FICO 8-style heuristics. Real moves vary by file
          thickness, derogatory history, and reporting lag — but the
          directionality holds.
        </p>
      </header>

      <div className="mt-12 grid lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-5">
          <Panel title="Starting Point">
            <Slider
              label="Current FICO"
              value={s.base}
              min={300}
              max={850}
              step={1}
              onChange={(v) => setS({ ...s, base: v })}
              suffix=""
            />
          </Panel>

          <Panel title="Utilization Engine">
            <Slider
              label="Current credit utilization"
              value={s.util}
              min={0}
              max={100}
              step={1}
              onChange={(v) =>
                setS({ ...s, util: v, payOff: Math.min(s.payOff, v) })
              }
              suffix="%"
            />
            <Slider
              label="Pay down by"
              value={s.payOff}
              min={0}
              max={s.util}
              step={1}
              onChange={(v) => setS({ ...s, payOff: v })}
              suffix="%"
            />
            <p className="text-xs text-muted-foreground">
              Sweet spot is under 10%. The first 30 points of reduction earn the
              most.
            </p>
          </Panel>

          <Panel title="New Credit Activity">
            <Toggle
              label="Open a new credit card"
              value={s.newCard}
              onChange={(v) => setS({ ...s, newCard: v })}
            />
            <Toggle
              label="Take out a new auto loan"
              value={s.newLoan}
              onChange={(v) => setS({ ...s, newLoan: v })}
            />
            <Toggle
              label="Close oldest revolving account"
              value={s.closeOld}
              onChange={(v) => setS({ ...s, closeOld: v })}
            />
            <Slider
              label="Additional hard inquiries (12 mo)"
              value={s.hardInquiries}
              min={0}
              max={6}
              step={1}
              onChange={(v) => setS({ ...s, hardInquiries: v })}
              suffix=""
            />
          </Panel>

          <Panel title="Age & Damage">
            <Slider
              label="Wait this many months"
              value={s.ageBoost}
              min={0}
              max={36}
              step={1}
              onChange={(v) => setS({ ...s, ageBoost: v })}
              suffix=" mo"
            />
            <Toggle
              label="Add a 30-day late payment"
              value={s.latePayment}
              onChange={(v) => setS({ ...s, latePayment: v })}
              danger
            />
            <Toggle
              label="Add a new collection account"
              value={s.collection}
              onChange={(v) => setS({ ...s, collection: v })}
              danger
            />
          </Panel>

          <button
            onClick={() => setS(DEFAULT)}
            className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground"
          >
            ↺ Reset all levers
          </button>
        </div>

        {/* Result */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-border bg-card/60 backdrop-blur p-8 shadow-card">
            <div className="grid place-items-center">
              <ScoreDial score={score} size={300} />
            </div>
            <div className="mt-6 flex items-baseline justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Δ Projected change
              </span>
              <span
                className={`font-display text-3xl ${
                  change >= 0
                    ? "text-emerald-fico"
                    : "text-[color:var(--crimson)]"
                }`}
              >
                {change >= 0 ? "+" : ""}
                {change}
              </span>
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {s.base} → {score} · enters{" "}
              <span style={{ color: band.color }}>{band.name}</span>
            </div>

            <div className="mt-6 border-t border-border pt-4 space-y-2 max-h-72 overflow-auto">
              {deltas.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Move a lever. The dial responds.
                </p>
              )}
              {deltas.map((d, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{d.label}</span>
                  <span
                    className={
                      d.delta >= 0
                        ? "text-emerald-fico"
                        : "text-[color:var(--crimson)]"
                    }
                  >
                    {d.delta >= 0 ? "+" : ""}
                    {d.delta}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card/50 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl">{title}</h3>
        <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
          MODULE
        </span>
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  suffix: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono tabular-nums text-foreground">
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full appearance-none h-1 bg-secondary rounded accent-[color:var(--gold)]"
      />
    </div>
  );
}

function Toggle({
  label,
  value,
  onChange,
  danger,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  danger?: boolean;
}) {
  return (
    <label className="flex items-center justify-between gap-4 cursor-pointer text-sm">
      <span className="text-muted-foreground">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition-colors ${
          value
            ? danger
              ? "bg-[color:var(--crimson)]"
              : "bg-emerald-fico"
            : "bg-secondary"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-background transition-transform ${
            value ? "translate-x-5" : ""
          }`}
        />
      </button>
    </label>
  );
}
