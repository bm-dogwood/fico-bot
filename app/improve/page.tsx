// app/improve/page.tsx
import type { Metadata } from "next";
import { ImproveClient } from "./improve-client";

export const metadata: Metadata = {
  title: "Boost Playbook — FICO.BOT",
  description:
    "Tactical, ranked plays to lift your FICO score by 20, 50, or 100 points.",
  openGraph: {
    title: "Boost Playbook — FICO.BOT",
    description:
      "Ranked tactics by effort, time-to-impact, and projected lift.",
  },
};

export default function ImprovePage() {
  return <ImproveClient />;
}
