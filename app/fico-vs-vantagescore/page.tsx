import type { Metadata } from "next";
import Script from "next/script";
import { faqSchema, articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "FICO vs VantageScore: Key Differences Explained (2025)",
  description:
    "FICO and VantageScore both use 300–850 but weight factors differently. Learn which score lenders use, how they differ, and why your scores may not match.",
  keywords: "FICO vs VantageScore, FICO score vs VantageScore, credit score models, which credit score do lenders use",
  alternates: { canonical: `${SITE_URL}/fico-vs-vantagescore` },
  openGraph: {
    title: "FICO vs VantageScore: Key Differences Explained (2025)",
    description: "Understand how FICO and VantageScore differ — and which one actually matters to lenders.",
    url: `${SITE_URL}/fico-vs-vantagescore`,
  },
};

const faqs = [
  { question: "Which credit score do lenders use most?", answer: "FICO scores are used in approximately 90% of U.S. lending decisions. Most mortgage lenders use FICO 2, 4, or 5. Auto and card lenders often use FICO 8 or FICO 9." },
  { question: "Why is my VantageScore higher than my FICO score?", answer: "VantageScore tends to be more lenient with thin credit files and treats medical collections differently. It also uses trended data, which can benefit consumers paying down debt. The models simply weight factors differently, so a 20–40 point gap is normal." },
  { question: "Does VantageScore matter?", answer: "VantageScore matters for monitoring and personal awareness, but most major lenders still pull FICO. Focus on improving your FICO score — if FICO improves, VantageScore almost always follows." },
  { question: "Do FICO and VantageScore use the same data?", answer: "Both models pull from the same underlying credit report data (Equifax, Experian, TransUnion), but they calculate scores differently from that data." },
  { question: "What is the minimum credit history needed for a FICO score?", answer: "FICO requires at least one account open for 6 months and reported to a bureau within the past 6 months. VantageScore can generate a score after just 1 month of credit history — a key difference for new credit users." },
];

export default function FicoVsVantageScorePage() {
  return (
    <>
      <Script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <Script id="schema-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: "FICO vs VantageScore", description: "Key differences between FICO and VantageScore credit models.", url: `${SITE_URL}/fico-vs-vantagescore` })) }} />
      <Script id="schema-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "FICO vs VantageScore", url: `${SITE_URL}/fico-vs-vantagescore` }])) }} />

      <main className="container seo-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>›</span><span>FICO vs VantageScore</span>
        </nav>

        <div className="hero">
          <div className="tag">Score Models</div>
          <h1>FICO vs VantageScore: What's the Difference?</h1>
          <p>Both models score you on a <strong>300–850 scale</strong>, but they weight factors differently, use different minimum data requirements, and are used in different contexts. Here's what you need to know.</p>
        </div>

        <section>
          <h2>Side-by-Side Comparison</h2>
          <table>
            <thead><tr><th>Feature</th><th>FICO Score 8</th><th>VantageScore 4.0</th></tr></thead>
            <tbody>
              <tr><td>Score range</td><td>300–850</td><td>300–850</td></tr>
              <tr><td>Creator</td><td>Fair Isaac Corporation</td><td>Equifax, Experian, TransUnion</td></tr>
              <tr><td>Lender usage</td><td>~90% of decisions</td><td>~10% (growing)</td></tr>
              <tr><td>Minimum history needed</td><td>6 months</td><td>1 month</td></tr>
              <tr><td>Medical debt</td><td>Included</td><td>Largely ignored</td></tr>
              <tr><td>Paid collections</td><td>Still counted (FICO 8)</td><td>Ignored if paid</td></tr>
              <tr><td>Trended data</td><td>No (FICO 8)</td><td>Yes</td></tr>
              <tr><td>Rent/utility history</td><td>Not included</td><td>Can be included</td></tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2>Factor Weighting Differences</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="card">
              <h3 style={{ color: "var(--accent)", marginBottom: "1rem" }}>FICO Score 8</h3>
              <table>
                <tbody>
                  <tr><td>Payment history</td><td style={{ color: "var(--accent)" }}>35%</td></tr>
                  <tr><td>Amounts owed</td><td style={{ color: "var(--accent)" }}>30%</td></tr>
                  <tr><td>Credit history length</td><td style={{ color: "var(--accent)" }}>15%</td></tr>
                  <tr><td>Credit mix</td><td style={{ color: "var(--accent)" }}>10%</td></tr>
                  <tr><td>New credit</td><td style={{ color: "var(--accent)" }}>10%</td></tr>
                </tbody>
              </table>
            </div>
            <div className="card">
              <h3 style={{ color: "#f59e0b", marginBottom: "1rem" }}>VantageScore 4.0</h3>
              <table>
                <tbody>
                  <tr><td>Payment history</td><td style={{ color: "#f59e0b" }}>41%</td></tr>
                  <tr><td>Depth of credit</td><td style={{ color: "#f59e0b" }}>20%</td></tr>
                  <tr><td>Credit utilization</td><td style={{ color: "#f59e0b" }}>20%</td></tr>
                  <tr><td>Recent credit</td><td style={{ color: "#f59e0b" }}>11%</td></tr>
                  <tr><td>Balances</td><td style={{ color: "#f59e0b" }}>6%</td></tr>
                  <tr><td>Available credit</td><td style={{ color: "#f59e0b" }}>2%</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section>
          <h2>Which Score Should You Focus On?</h2>
          <p>For most Americans, <strong>FICO is what matters most</strong> when applying for mortgages, auto loans, or credit cards. The vast majority of lenders — especially mortgage lenders — pull FICO scores. Focus your improvement efforts on FICO, and VantageScore will generally improve in parallel.</p>
          <p>VantageScore is most useful for <strong>credit monitoring</strong>. It's the model used by many free credit score services (Credit Karma, Capital One CreditWise, etc.). Treat it as a directional indicator, not an exact number a lender will see.</p>
        </section>

        <section>
          <h2>Why Your Scores Differ Across Bureaus</h2>
          <p>Even within FICO, you have <strong>three different scores</strong> — one from each bureau (Equifax, Experian, TransUnion). Lenders don't all report to all three bureaus, so each bureau may have slightly different data. Mortgage lenders typically pull all three and use the middle score.</p>
        </section>

        <section>
          <h2>The Rise of FICO 10T</h2>
          <p>FICO 10 and 10T (trended) are newer models that Fannie Mae and Freddie Mac began adopting for mortgage underwriting in 2024–2025. FICO 10T uses <strong>24 months of trended data</strong>, meaning it rewards consistent balance paydown and penalizes growing balances — even if your current utilization looks fine. This is a significant shift for mortgage applicants.</p>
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
