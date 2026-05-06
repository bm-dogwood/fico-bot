import type { Metadata } from "next";
import Script from "next/script";
import { faqSchema, articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Credit Score Ranges: Complete FICO & VantageScore Breakdown (2025)",
  description:
    "Explore every credit score range from 300–850. Understand what poor, fair, good, very good, and exceptional scores mean for loans, mortgages, and credit cards.",
  keywords: "credit score ranges, FICO score ranges, credit score chart, 300-850 credit score, credit score breakdown",
  alternates: { canonical: `${SITE_URL}/credit-score-ranges` },
  openGraph: {
    title: "Credit Score Ranges: Complete FICO & VantageScore Breakdown (2025)",
    description: "Every credit score range explained — what they mean, who falls in each tier, and what you can qualify for.",
    url: `${SITE_URL}/credit-score-ranges`,
  },
};

const faqs = [
  { question: "What is the lowest possible credit score?", answer: "The lowest possible FICO score is 300. However, it's extremely rare to have a score this low. It typically requires multiple recent defaults, maxed-out credit, and collections." },
  { question: "What is the highest credit score possible?", answer: "The highest FICO score is 850, representing a perfect score. Approximately 1.5% of Americans achieve this. A score of 800+ is considered exceptional and qualifies for the same rates as 850." },
  { question: "What credit score do you need for a credit card?", answer: "Basic credit cards are available for all score ranges, including secured cards for poor credit (below 580). Rewards cards typically require good credit (670+), and premium travel cards often require 720+." },
  { question: "Is 750 a good credit score?", answer: "Yes, 750 is in the 'very good' range (740–799). At this level, you'll qualify for excellent rates on mortgages, auto loans, and credit cards. It's above the national average of approximately 718." },
];

const tiers = [
  { range: "800–850", label: "Exceptional", color: "#22d3ee", pct: "21%", description: "Best available interest rates. Lenders compete for your business. Auto approval on most premium products.", products: "Best credit cards, lowest mortgage rates, 0% APR offers" },
  { range: "740–799", label: "Very Good", color: "#34d399", pct: "25%", description: "Near-best rates. Rarely declined for mainstream credit products. Small margin vs exceptional.", products: "Premium rewards cards, competitive mortgages, excellent auto rates" },
  { range: "670–739", label: "Good", color: "#a3e635", pct: "21%", description: "At or above national average. Most credit products available. Rates slightly above the best.", products: "Most credit cards, standard mortgages, good auto loans" },
  { range: "580–669", label: "Fair", color: "#f59e0b", pct: "18%", description: "Subprime territory. Higher rates. Some products unavailable or require secured versions.", products: "Secured cards, subprime auto loans, FHA mortgages (580+)" },
  { range: "300–579", label: "Poor", color: "#f87171", pct: "15%", description: "Significant credit damage. Credit rebuilding required. Secured products and credit-builder loans.", products: "Secured credit cards, credit-builder loans, rent-reporting services" },
];

export default function CreditScoreRangesPage() {
  return (
    <>
      <Script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <Script id="schema-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: "Credit Score Ranges Explained", description: "Complete breakdown of every FICO credit score range.", url: `${SITE_URL}/credit-score-ranges` })) }} />
      <Script id="schema-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Credit Score Ranges", url: `${SITE_URL}/credit-score-ranges` }])) }} />

      <main className="container seo-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>›</span><span>Credit Score Ranges</span>
        </nav>

        <div className="hero">
          <div className="tag">Score Ranges</div>
          <h1>Credit Score Ranges Explained</h1>
          <p>FICO scores run from <strong>300 to 850</strong>. Each tier carries different implications for the rates and products you can access. Here's the complete breakdown.</p>
        </div>

        <section>
          <h2>FICO Score Tiers</h2>
          <div style={{ marginBottom: "1.5rem" }}>
            <div className="score-bar">
              <div style={{ background: "#f87171", flex: 15 }} title="Poor: 300–579" />
              <div style={{ background: "#f59e0b", flex: 18 }} title="Fair: 580–669" />
              <div style={{ background: "#a3e635", flex: 21 }} title="Good: 670–739" />
              <div style={{ background: "#34d399", flex: 25 }} title="Very Good: 740–799" />
              <div style={{ background: "#22d3ee", flex: 21 }} title="Exceptional: 800–850" />
            </div>
            <p style={{ fontSize: "0.8rem", marginTop: "0.5rem", marginBottom: 0 }}>300 ←————————————————————————→ 850</p>
          </div>

          {tiers.map((t) => (
            <div key={t.range} className="card" style={{ borderLeft: `3px solid ${t.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.5rem" }}>
                <h3 style={{ color: t.color }}>{t.label} <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>({t.range})</span></h3>
                <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{t.pct} of consumers</span>
              </div>
              <p style={{ marginBottom: "0.5rem" }}>{t.description}</p>
              <p style={{ margin: 0, fontSize: "0.9rem" }}><strong style={{ color: "var(--text)" }}>Products: </strong>{t.products}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>What Causes Scores to Fall in Each Range</h2>
          <p>Scores aren't arbitrary — they reflect specific credit behaviors. Consumers in the exceptional range typically have accounts open for 10+ years, zero missed payments in the past 7 years, utilization below 10%, and a mix of credit types.</p>
          <p>Consumers in the poor range typically have one or more of: recent bankruptcy, multiple collections, frequent late payments, maxed-out credit cards, or very new credit files with limited history.</p>
        </section>

        <section>
          <h2>How Score Ranges Affect Interest Rates</h2>
          <table>
            <thead><tr><th>Score Range</th><th>30-Year Mortgage APR</th><th>Auto Loan APR</th><th>Credit Card APR</th></tr></thead>
            <tbody>
              <tr><td>760–850</td><td>~6.4%</td><td>~5.2%</td><td>~18%</td></tr>
              <tr><td>700–759</td><td>~6.6%</td><td>~6.5%</td><td>~20%</td></tr>
              <tr><td>680–699</td><td>~6.8%</td><td>~8.0%</td><td>~22%</td></tr>
              <tr><td>660–679</td><td>~7.1%</td><td>~10.5%</td><td>~24%</td></tr>
              <tr><td>640–659</td><td>~7.5%</td><td>~13.0%</td><td>~26%</td></tr>
              <tr><td>620–639</td><td>~8.1%</td><td>~15.0%</td><td>~28%</td></tr>
            </tbody>
          </table>
          <p style={{ fontSize: "0.85rem" }}>Rates are approximate and vary by lender, loan size, and market conditions.</p>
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
