import type { Metadata } from "next";
import Script from "next/script";
import { faqSchema, articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Credit Score Simulator: What-If Scenarios & Score Impact (2025)",
  description:
    "Use our credit score simulator to see how actions like paying off debt, opening a new card, or missing a payment will affect your FICO score. Free what-if tool.",
  keywords: "credit score simulator, what if credit score, credit score calculator, how will my score change, credit score impact",
  alternates: { canonical: `${SITE_URL}/credit-score-simulator` },
  openGraph: {
    title: "Credit Score Simulator: What-If Scenarios & Score Impact (2025)",
    description: "Simulate how paying off debt, opening accounts, or missing payments will impact your FICO score.",
    url: `${SITE_URL}/credit-score-simulator`,
  },
};

const faqs = [
  { question: "How accurate is a credit score simulator?", answer: "Credit score simulators provide estimates based on how FICO weighs factors. They're directionally accurate but not exact, since your actual score depends on the precise algorithm version and all data in your file. Use simulators for planning, not prediction." },
  { question: "Will paying off my car loan raise my credit score?", answer: "Paradoxically, paying off an installment loan can cause a small temporary drop (5–15 points) because it reduces your credit mix and closes an active account. Long-term, eliminating debt improves your financial profile." },
  { question: "How much does opening a new credit card affect your score?", answer: "Opening a new card typically causes a temporary dip of 5–10 points from the hard inquiry and average age reduction. Within 6–12 months, the added available credit usually results in a net positive if you keep balances low." },
  { question: "How much does a missed payment drop your score?", answer: "A single 30-day missed payment typically drops a score by 60–110 points. Higher scores experience larger drops. The negative impact is greatest in the first 2 years, then gradually diminishes." },
];

const scenarios = [
  { action: "Pay off $5,000 credit card balance (was 50% util → 0%)", impact: "+40 to +100", direction: "up" },
  { action: "Miss one payment (30 days late)", impact: "−60 to −110", direction: "down" },
  { action: "Open a new credit card (hard inquiry)", impact: "−5 to −10 short-term", direction: "down" },
  { action: "Close your oldest credit card", impact: "−10 to −25", direction: "down" },
  { action: "Apply for a mortgage (hard inquiry)", impact: "−5 to −15", direction: "down" },
  { action: "Become authorized user on a clean account", impact: "+10 to +50", direction: "up" },
  { action: "Get a collection account deleted", impact: "+20 to +80", direction: "up" },
  { action: "Lower utilization from 80% to 10%", impact: "+50 to +130", direction: "up" },
  { action: "Pay off auto loan (installment)", impact: "−5 to +10 (mixed)", direction: "neutral" },
  { action: "6 consecutive on-time payments", impact: "+10 to +30", direction: "up" },
];

export default function CreditScoreSimulatorPage() {
  return (
    <>
      <Script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <Script id="schema-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: "Credit Score Simulator", description: "What-if credit score scenarios and estimated score impacts.", url: `${SITE_URL}/credit-score-simulator` })) }} />
      <Script id="schema-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Credit Score Simulator", url: `${SITE_URL}/credit-score-simulator` }])) }} />

      <main className="container seo-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>›</span><span>Credit Score Simulator</span>
        </nav>

        <div className="hero">
          <div className="tag">What-If Tool</div>
          <h1>Credit Score Simulator</h1>
          <p>Before you make a financial move, understand its likely impact on your FICO score. Our simulator covers the most common credit scenarios with estimated point changes.</p>
        </div>

        <section>
          <h2>Common Scenarios & Score Impact</h2>
          <table>
            <thead><tr><th>Scenario</th><th>Estimated Score Impact</th></tr></thead>
            <tbody>
              {scenarios.map((s) => (
                <tr key={s.action}>
                  <td>{s.action}</td>
                  <td style={{
                    color: s.direction === "up" ? "#34d399" : s.direction === "down" ? "#f87171" : "#f59e0b",
                    fontWeight: 600,
                    whiteSpace: "nowrap"
                  }}>{s.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h2>How Credit Score Simulation Works</h2>
          <p>Credit score simulators model the impact of hypothetical changes by applying FICO's published factor weights to your credit profile. The five core variables are payment history (35%), utilization (30%), history length (15%), credit mix (10%), and new credit (10%).</p>
          <p>A simulator estimates what happens when you change one of these variables while holding others constant. In reality, actions often affect multiple factors simultaneously — which is why ranges rather than exact numbers are provided.</p>
        </section>

        <section>
          <h2>The Utilization Simulation Deep Dive</h2>
          <p>Utilization is the most responsive variable in the short term because it's recalculated every month when your statement closes. This means:</p>
          <ul>
            <li>Paying down $5,000 on a $10,000-limit card (50% → 0%) can add <strong>50–100 points within 30 days</strong></li>
            <li>Maxing out a card (0% → 95%) can drop your score by <strong>40–90 points</strong> almost immediately</li>
            <li>The optimal utilization for maximum score is <strong>1–6%</strong> — not 0%, because some activity signals responsible use</li>
          </ul>
        </section>

        <section>
          <h2>Stacking Positive Actions</h2>
          <p>The most powerful credit improvement strategies combine multiple positive actions simultaneously. For example:</p>
          <div className="card">
            <h3 style={{ color: "var(--accent)", marginBottom: "0.75rem" }}>Example: 90-Day Score Boost Plan</h3>
            <table>
              <tbody>
                <tr><td>Pay all balances to under 10% utilization</td><td style={{ color: "#34d399" }}>+40–100 pts</td></tr>
                <tr><td>Dispute and remove one credit error</td><td style={{ color: "#34d399" }}>+20–50 pts</td></tr>
                <tr><td>No new hard inquiries for 90 days</td><td style={{ color: "#34d399" }}>+5–10 pts</td></tr>
                <tr><td><strong>Total estimated gain</strong></td><td style={{ color: "#34d399" }}><strong>+65–160 pts</strong></td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>What a Simulator Can't Predict</h2>
          <p>Simulators have limitations. They can't account for the exact FICO version your lender uses (there are 60+ versions), the specific data in your credit file, or how your score interacts with overlapping changes. They also can't simulate the impact of bankruptcy, foreclosure, or judgment — these have severe and long-lasting effects that require case-by-case analysis.</p>
        </section>

        <section aria-label="Frequently asked questions">
          <h2>Frequently Asked Questions</h2>
          {faqs.map((f) => (
            <div key={f.question} className="card">
              <h3 style={{ color: "var(--text)", marginBottom: "0.5rem" }}>{f.question}</h3>
              <p style={{ margin: 0 }}>{f.answer}</p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
