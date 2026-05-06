import type { Metadata } from "next";
import DisputesPage from "./DisputesPage";

export const metadata: Metadata = {
  title: "Dispute Lab — FICO.BOT",
  description:
    "FCRA-grade dispute letter templates for late-pays, mixed files, identity errors, and unverified collections.",
  openGraph: {
    title: "Dispute Lab — FICO.BOT",
    description: "Generate a credit bureau dispute letter in 90 seconds.",
  },
};

export default function Page() {
  return <DisputesPage />;
}
