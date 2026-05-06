export type Band = {
  name: string;
  min: number;
  max: number;
  color: string; // css var
  blurb: string;
  approval: string;
  apr: string;
};

export const BANDS: Band[] = [
  {
    name: "Poor",
    min: 300,
    max: 579,
    color: "var(--score-poor)",
    blurb:
      "Lenders see elevated risk. Secured cards and credit-builder loans are your runway.",
    approval: "≈ 25% approval on unsecured cards",
    apr: "29.99%+ APR typical",
  },
  {
    name: "Fair",
    min: 580,
    max: 669,
    color: "var(--score-fair)",
    blurb: "Subprime territory. Approvals exist, but pricing is unkind.",
    approval: "≈ 55% approval",
    apr: "24–29% APR typical",
  },
  {
    name: "Good",
    min: 670,
    max: 739,
    color: "var(--score-good)",
    blurb: "The U.S. average. You qualify for most prime products.",
    approval: "≈ 80% approval",
    apr: "18–24% APR typical",
  },
  {
    name: "Very Good",
    min: 740,
    max: 799,
    color: "var(--score-vgood)",
    blurb: "Below-average risk. Premium cards open up. Mortgage tier improves.",
    approval: "≈ 92% approval",
    apr: "14–20% APR typical",
  },
  {
    name: "Exceptional",
    min: 800,
    max: 850,
    color: "var(--score-exc)",
    blurb:
      "Top 21% of consumers. Best pricing, highest limits, concierge offers.",
    approval: "≈ 98% approval",
    apr: "12–18% APR typical",
  },
];

export function bandFor(score: number): Band {
  return BANDS.find((b) => score >= b.min && score <= b.max) ?? BANDS[0];
}

export const FACTORS = [
  { key: "history", name: "Payment History", weight: 35 },
  { key: "util", name: "Amounts Owed", weight: 30 },
  { key: "age", name: "Length of History", weight: 15 },
  { key: "mix", name: "Credit Mix", weight: 10 },
  { key: "inquiries", name: "New Credit", weight: 10 },
];
