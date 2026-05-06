"use clients";
import { useMemo } from "react";
import { BANDS, bandFor } from "@/lib/fico";

export function ScoreDial({
  score,
  size = 320,
}: {
  score: number;
  size?: number;
}) {
  const clamped = Math.max(300, Math.min(850, score));
  const pct = (clamped - 300) / 550;
  const r = size / 2 - 18;
  const c = 2 * Math.PI * r;
  const arc = c * 0.75; // 270deg arc
  const offset = arc * (1 - pct);
  const band = bandFor(clamped);

  const ticks = useMemo(() => Array.from({ length: 56 }, (_, i) => i), []);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 -rotate-[135deg]"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="oklch(0.30 0.02 160 / .5)"
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray={`${arc} ${c}`}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={band.color}
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray={`${arc} ${c}`}
          strokeDashoffset={offset}
          style={{
            transition:
              "stroke-dashoffset .8s cubic-bezier(.2,.7,.2,1), stroke .4s",
          }}
        />
      </svg>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 spin-slow opacity-40"
      >
        {ticks.map((i) => {
          const a = (i / ticks.length) * Math.PI * 2;
          const x1 = size / 2 + Math.cos(a) * (r - 22);
          const y1 = size / 2 + Math.sin(a) * (r - 22);
          const x2 = size / 2 + Math.cos(a) * (r - 30);
          const y2 = size / 2 + Math.sin(a) * (r - 30);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="oklch(0.78 0.10 145 / .4)"
              strokeWidth={1}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="font-mono text-xs text-muted-foreground tracking-[0.3em]">
            FICO® SCORE
          </div>
          <div
            className="font-display text-7xl font-bold tabular-nums"
            style={{ color: band.color }}
          >
            {Math.round(clamped)}
          </div>
          <div
            className="text-sm uppercase tracking-widest mt-1"
            style={{ color: band.color }}
          >
            {band.name}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {BANDS[0].min}—{BANDS.at(-1)!.max}
          </div>
        </div>
      </div>
    </div>
  );
}
