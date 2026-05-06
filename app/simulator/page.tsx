// app/simulator/page.tsx
import type { Metadata } from "next";
import { SimulatorClient } from "./simulator-client";

export const metadata: Metadata = {
  title: "What-If Simulator — FICO.BOT",
  description:
    "Model how paying down balances, opening new lines, or closing old accounts will move your FICO score.",
  openGraph: {
    title: "FICO Simulator — FICO.BOT",
    description: "Pull the levers, watch the dial.",
  },
};

export default function SimulatorPage() {
  return <SimulatorClient />;
}
