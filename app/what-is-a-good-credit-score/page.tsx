import type { Metadata } from "next";
import Script from "next/script";
import { faqSchema, articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "What Is a Good Credit Score? Ranges, Tiers & What Lenders Want",
  description:
    "A good credit score is 670–739 on the FICO scale. Learn every credit score tier from poor to exceptional, what lenders look for, and how your score affects interest rates.",
  keywords: "good credit score, what is a good credit score, credit score tiers, FICO score ranges",
  alternates: { canonical: `${SITE_URL}/what-is-a-good-credit-score` },
  openGraph: {
    title: "What Is a Good Credit Score? Ranges, Tiers & What Lenders Want",
    description: "Understand every FICO credit score tier and what qualifies as good, very good, or exceptional.",
    url: `${SITE_URL}/what-is-a-good-credit-score`,
  },
};

const faqs = [
  { question: "What credit score is needed to buy a house?", answer: "Most conventional mortgages require a minimum 620 FICO score. FHA loans accept scores as low as 580 with 3.5% down, or 500 with 10% down. The best mortgage rates go to borrowers with 740+." },
  { question: "Is 700 a good credit score?", answer: "Yes. A 700 FICO score falls in the 'good' range (670–739). You'll qualify for most credit products, though you may not receive the absolute lowest interest rates reserved for 740+ borrowers." },
  { question: "What credit score do you start with?", answer: "You don't start with a score. A FICO score is generated only after you have at least one account that has been open for 6 months and reported to a bureau in the past 6 months." },
  { question: "Can I get a car loan with a 600 credit score?", answer: "Yes, many auto lenders approve loans for scores in the 580–669 (fair) range, but expect interest rates of 9–15% vs. 5–6% for borrowers with good credit." },
  { question: "How many Americans have a credit score above 800?", answer: "Approximately 21–23% of Americans have a FICO score of 800 or higher, according to FICO's most recent data." },
];

export default function WhatIsAGoodCreditScorePage() {
  return (
    <>
      <Script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <Script id="schema-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: "What Is a Good Credit Score?", description: "A complete guide to FICO credit score tiers and what lenders look for.", url: `${SITE_URL}/what-is-a-good-credit-score` })) }} />
      <Script id="schema-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "What Is a Good Credit Score?", url: `${SITE_URL}/what-is-a-good-credit-score` }])) }} />

      <main className="container seo-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>›</span><span>What Is a Good Credit Score?</span>
        </nav>

        <div className="hero">
          <div className="tag">Credit Score Basics</div>
          <h1>What Is a Good Credit Score?</h1>
          <p>A <strong>good FICO credit score</strong> falls between <strong>670 and 739</strong>. But understanding every tier — and what lenders actually reward — can save you thousands of dollars in interest.</p>
        </div>

        <section>
          <h2>FICO Score Ranges at a Glance</h2>
          <table>
            <thead><tr><th>Score Range</th><th>Rating</th><th>What It Means</th></tr></thead>
            <tbody>
              <tr><td>800–850</td><td style={{color:"#22d3ee"}}>Exceptional</td><td>Best rates on all products; top 20% of consumers</td></tr>
              <tr><td>740–799</td><td style={{color:"#34d399"}}>Very Good</td><td>Above-average rates; minimal lender risk</td></tr>
              <tr><td>670–739</td><td style={{color:"#a3e635"}}>Good</td><td>Near or above national average; most loans approved</td></tr>
              <tr><td>580–669</td><td style={{color:"#f59e0b"}}>Fair</td><td>Subprime territory; higher rates, stricter terms</td></tr>
              <tr><td>300–579</td><td style={{color:"#f87171"}}>Poor</td><td>Credit rebuilding needed; secured cards recommended</td></tr>
            </tbody>
          </table>

          <p>The FICO score range runs from <strong>300 to 850</strong>. While any score above 670 is technically "good," the sweet spot that unlocks the best mortgage and auto rates is <strong>740 or higher</strong>. At that threshold, lenders classify you as a low-risk borrower and compete for your business.</p>
        </section>

        <section>
          <h2>What Makes a Credit Score "Good"?</h2>
          <p>Credit scores are calculated from five key factors. FICO weights them as follows:</p>
          <div className="card">
            <table>
              <thead><tr><th>Factor</th><th>FICO Weight</th></tr></thead>
              <tbody>
                <tr><td>Payment History</td><td>35%</td></tr>
                <tr><td>Amounts Owed (Utilization)</td><td>30%</td></tr>
                <tr><td>Length of Credit History</td><td>15%</td></tr>
                <tr><td>Credit Mix</td><td>10%</td></tr>
                <tr><td>New Credit (Inquiries)</td><td>10%</td></tr>
              </tbody>
            </table>
          </div>
          <p>To achieve a <strong>good credit score</strong>, focus first on payment history and utilization — together they make up 65% of your score. Never miss a payment, and keep revolving balances below 30% of your credit limits (ideally under 10%).</p>
        </section>

        <section>
          <h2>How a Good Score Saves You Money</h2>
          <p>The difference between a fair score (620) and an exceptional score (800) can translate to <strong>$50,000+ in lifetime interest savings</strong> on a 30-year mortgage. On a $400,000 home loan, a borrower with a 760 score might secure a 6.5% rate while a 620-score borrower pays 8.1% — that's over $140,000 in additional interest payments.</p>
          <p>Even on smaller purchases like auto loans or credit cards, improving from fair to good credit typically saves <strong>3–5 percentage points</strong> in APR.</p>
        </section>

        <section>
          <h2>Average Credit Score in the U.S.</h2>
          <p>The average FICO score in the United States has climbed to approximately <strong>718</strong>, according to recent FICO data. This places the average American squarely in the "good" category. However, averages vary significantly by age group — older Americans tend to have higher scores due to longer credit histories.</p>
        </section>

        <section>
          <h2>How to Reach a Good Credit Score</h2>
          <p>If your score is below 670, here are the most impactful moves:</p>
          <ul>
            <li><strong>Eliminate late payments</strong> — even one 30-day late can drop a score by 60–110 points</li>
            <li><strong>Lower your credit utilization</strong> — pay down balances to under 30% of each card's limit</li>
            <li><strong>Dispute inaccuracies</strong> — roughly 25% of credit reports contain errors that may be lowering your score</li>
            <li><strong>Become an authorized user</strong> — piggybacking on a family member's account can add positive history fast</li>
            <li><strong>Avoid new hard inquiries</strong> — space out applications by at least 6 months</li>
          </ul>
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
