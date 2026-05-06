import type { Metadata } from "next";
import Script from "next/script";
import { faqSchema, articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "How to Improve Your Credit Score: 12 Proven Strategies (2025)",
  description:
    "Learn how to improve your credit score fast with 12 proven strategies. From lowering utilization to disputing errors, find out exactly how many points each action can add.",
  keywords: "how to improve credit score, raise credit score fast, boost FICO score, credit score tips",
  alternates: { canonical: `${SITE_URL}/how-to-improve-credit-score` },
  openGraph: {
    title: "How to Improve Your Credit Score: 12 Proven Strategies (2025)",
    description: "Proven, actionable steps to raise your FICO score — with estimated point gains for each strategy.",
    url: `${SITE_URL}/how-to-improve-credit-score`,
  },
};

const faqs = [
  { question: "How fast can I improve my credit score?", answer: "With aggressive action — paying down balances and disputing errors — you can see improvements in 30–60 days. Significant jumps of 50–100 points typically take 3–6 months of consistent behavior." },
  { question: "Does paying off a collection improve my credit score?", answer: "Paying a collection may or may not improve your FICO score. Newer FICO models (9 and 10) ignore paid collections, but many lenders still use FICO 8, which factors them in. Negotiate a 'pay for delete' when possible." },
  { question: "Will closing a credit card hurt my score?", answer: "Yes, closing a card can hurt your score by increasing your utilization ratio and reducing average account age. Keep older zero-balance cards open if possible." },
  { question: "How much does a late payment hurt your score?", answer: "A single 30-day late payment can drop your score 60–110 points, depending on your score tier. Higher scores experience larger drops because they have more to lose." },
  { question: "Does checking my own credit score lower it?", answer: "No. Checking your own credit is a 'soft inquiry' and has zero impact on your score. Only 'hard inquiries' from lenders lower your score, and only by a few points." },
];

const strategies = [
  { action: "Pay down credit card balances to <10% utilization", pointGain: "+20 to +100", timeline: "30–45 days" },
  { action: "Dispute and remove credit report errors", pointGain: "+10 to +50", timeline: "30–60 days" },
  { action: "Get added as an authorized user", pointGain: "+10 to +50", timeline: "30–60 days" },
  { action: "Pay all bills on time every month", pointGain: "+5 to +20/mo", timeline: "Ongoing" },
  { action: "Pay off a collection account (pay-for-delete)", pointGain: "+15 to +60", timeline: "30–60 days" },
  { action: "Request a credit limit increase", pointGain: "+5 to +25", timeline: "Immediate" },
  { action: "Open a secured credit card (thin file)", pointGain: "+10 to +40", timeline: "3–6 months" },
  { action: "Add a credit-builder loan", pointGain: "+10 to +30", timeline: "6–12 months" },
  { action: "Avoid new hard inquiries for 6+ months", pointGain: "+5 to +15", timeline: "6 months" },
  { action: "Keep old accounts open", pointGain: "Prevents –5 to –20 loss", timeline: "Ongoing" },
  { action: "Diversify credit mix (add installment loan)", pointGain: "+5 to +20", timeline: "6–12 months" },
  { action: "Negotiate goodwill deletion for old lates", pointGain: "+20 to +80", timeline: "30–90 days" },
];

export default function HowToImproveCreditScorePage() {
  return (
    <>
      <Script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <Script id="schema-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: "How to Improve Your Credit Score", description: "12 proven strategies to raise your FICO score fast.", url: `${SITE_URL}/how-to-improve-credit-score` })) }} />
      <Script id="schema-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "How to Improve Credit Score", url: `${SITE_URL}/how-to-improve-credit-score` }])) }} />

      <main className="container seo-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>›</span><span>How to Improve Your Credit Score</span>
        </nav>

        <div className="hero">
          <div className="tag">Score Improvement</div>
          <h1>How to Improve Your Credit Score</h1>
          <p>Your credit score is one of the most actionable numbers in your financial life. Unlike income, which takes years to grow, a FICO score can jump <strong>50–150 points</strong> in under six months with the right moves.</p>
        </div>

        <section>
          <h2>12 Strategies With Estimated Point Gains</h2>
          <table>
            <thead><tr><th>Action</th><th>Estimated Gain</th><th>Timeline</th></tr></thead>
            <tbody>
              {strategies.map((s) => (
                <tr key={s.action}>
                  <td>{s.action}</td>
                  <td style={{ color: "var(--accent)", whiteSpace: "nowrap" }}>{s.pointGain}</td>
                  <td style={{ whiteSpace: "nowrap" }}>{s.timeline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h2>The 30% Utilization Rule (And Why 10% Is Better)</h2>
          <p>Credit utilization — the percentage of your available credit you're using — accounts for <strong>30% of your FICO score</strong>. The conventional wisdom says stay below 30%. But data shows consumers with scores above 800 average <strong>under 7% utilization</strong>.</p>
          <p>If you have a $10,000 credit limit across all cards, aim to carry no more than $700 in balances at statement close. Pay before the statement closes, not just before the due date — that's when your balance is reported to bureaus.</p>
        </section>

        <section>
          <h2>The Fastest Way: Dispute Errors</h2>
          <p>A Federal Trade Commission study found that <strong>1 in 5 consumers</strong> had an error on at least one credit report. Common errors include accounts that aren't yours, incorrect payment statuses, duplicate accounts, and outdated negative items.</p>
          <p>Disputing and removing a single major error can add <strong>40–100 points</strong> to your score — making this potentially the fastest improvement available. You can dispute errors directly with Equifax, Experian, and TransUnion at no cost.</p>
        </section>

        <section>
          <h2>Payment History: The Non-Negotiable</h2>
          <p>At 35% of your score, payment history is the single most important factor. One 30-day late payment stays on your report for 7 years and can drop a score by 60–110 points. The good news: its impact fades significantly after 2 years of on-time payments.</p>
          <p><strong>Set up autopay</strong> for at least the minimum payment on every account. Never miss a payment due to forgetfulness.</p>
        </section>

        <section>
          <h2>Goodwill Letters: A Hidden Gem</h2>
          <p>If you have an isolated late payment on an otherwise perfect record, write a goodwill letter to your lender requesting removal. Many creditors honor these requests, especially if you've been a long-term customer with an otherwise clean history. A successful goodwill deletion can add <strong>20–80 points</strong>, depending on the severity of the original mark.</p>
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
