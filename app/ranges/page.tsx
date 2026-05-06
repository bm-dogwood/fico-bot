import type { Metadata } from "next";
import RangesPage from "./RangesPage";

export const metadata: Metadata = {
  title: "Score Range Atlas — FICO.BOT",
  description:
    "An annotated walk through the 300–850 FICO spectrum: tiers, approval odds, APR ranges, and what each band unlocks.",
  openGraph: {
    title: "Score Range Atlas — FICO.BOT",
    description: "300 to 850, demystified.",
  },
};

export default function Page() {
  return <RangesPage />;
}
