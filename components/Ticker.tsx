const items = [
  "AVG U.S. FICO 717",
  "TOP TIER 800+",
  "21.2% OF AMERICANS ARE EXCEPTIONAL",
  "PAYMENT HISTORY = 35%",
  "UTILIZATION SWEET SPOT < 10%",
  "AGE OF OLDEST ACCOUNT MATTERS",
  "NEW INQUIRY ≈ −5 PTS",
  "CHARGE-OFFS LINGER 7 YEARS",
  "BANKRUPTCY UP TO 10 YEARS",
];
export function Ticker() {
  const row = [...items, ...items];
  return (
    <div className="border-y border-border bg-card/40 overflow-hidden">
      <div className="flex gap-10 py-3 ticker whitespace-nowrap font-mono text-xs tracking-[0.25em] text-muted-foreground">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-fico" /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}
