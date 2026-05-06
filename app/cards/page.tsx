// app/cards/page.tsx
import type { Metadata } from "next";
import { CardsClient } from "./cards-client";

export const metadata: Metadata = {
  title: "Card Matcher — FICO.BOT",
  description:
    "Browse the credit card landscape filtered by your FICO tier — from secured starters to titanium metal slabs.",
  openGraph: {
    title: "Card Matcher — FICO.BOT",
    description: "Filter the issuer landscape by your tier.",
  },
};

export default function CardsPage() {
  return <CardsClient />;
}
