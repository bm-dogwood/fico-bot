import type { Metadata } from "next";
import Script from "next/script";
import { faqSchema, articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Tips to Raise Your Credit Score by 50, 100, or 150 Points (2025)",
  description:
    "Specific, actionable tips to raise your credit score by 50, 100, or 150 points. Includes timelines, expected point gains, and step-by-step instructions for each strategy.",
  keywords: "tips to raise credit score, raise credit score 100 points, improve FICO score fast, credit score tips 2025",
  alternates: { canonical: `${SITE_URL}/tips-to-raise-credit-score` },
  openGraph: {
    title: "Tips to Raise Your Credit Score by 50, 100, or 150 Points (2025)",
    description: "Step-by-step tips with expected point gains to reach your credit score goal.",
    url: `${SITE_URL}/tips-to-raise-credit-score`,
  },
};

const faqs = [
  { question: "How can I raise my credit score by 100 points in 30 days?", answer: "A 100-point jump in 30 days is ambitious but possible if you have two compounding issues: high utilization AND a credit report error. Paying down a maxed card can add 40–80 points; removing a major error can add 30–60 more. These would need to be resolved within the same billing cycle." },
  { question: "What raises your credit score the most?", answer: "Lowering utilization and eliminating late payments have the biggest single-factor impact. But the biggest overall gains come from combining multiple positive actions: disputing errors, lowering utilization, and maintaining perfect payment history simultaneously." },
  { question: "How long does it take to get a 700 credit score from 500?", answer: "Going from 500 to 700 typically takes 12–24 months of consistent positive behavior. The key actions: dispute all inaccuracies, resolve collections, maintain zero late payments, and aggressively lower utilization. Progress accelerates after the first 6 months." },
  { question: "Does a credit score go up after paying off debt?", answer: "Yes, but how much depends on the type of debt. Paying off revolving debt (credit cards) improves utilization and can boost your score significantly within 30 days. Paying off installment debt (loans) has a smaller and sometimes mixed short-term effect." },
  { question: "What is the 15/3 credit card payment hack?", answer: "The 15/3 rule suggests making two payments per month: one 15 days before your statement closes and one 3 days before. By paying down your balance before the statement closes, you lower the utilization that gets reported to bureaus — potentially boosting your score." },
];

const goalPlans = [
  {
    goal: "Raise Score by 50 Points",
    timeline: "1–3 months",
    steps: [
      "Pay all credit card balances to under 30% utilization",
      "Set up autopay to prevent any missed payments",
      "Pull your credit reports and dispute any obvious errors",
      "Request a credit limit increase on one card (no hard pull if asked)",
    ],
  },
  {
    goal: "Raise Score by 100 Points",
    timeline: "3–6 months",
    steps: [
      "Pay all balances to under 10% utilization on every card",
      "Dispute all inaccurate items across all three bureaus",
      "Resolve or negotiate deletion of any collection accounts",
      "Ensure 6+ consecutive months of on-time payments",
      "Avoid all new hard inquiries during this period",
    ],
  },
  {
    goal: "Raise Score by 150 Points",
    timeline: "6–18 months",
    steps: [
      "Complete all steps in the 100-point plan above",
      "Write goodwill letters for any isolated late payments",
      "Add a secured card or credit-builder loan to diversify credit mix",
      "Become an authorized user on a family member's aged, clean account",
      "Keep all accounts open and active with small monthly charges",
      "Wait for negative items to age (impact lessens after 2 years)",
    ],
  },
];

export default function TipsToRaiseCreditScorePage() {
  return (
    <>
      <Script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <Script id="schema-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: "Tips to Raise Your Credit Score", description: "Goal-based plans to raise your credit score by 50, 100, or 150 points.", url: `${SITE_URL}/tips-to-raise-credit-score` })) }} />
      <Script id="schema-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Tips to Raise Credit Score", url: `${SITE_URL}/tips-to-raise-credit-score` }])) }} />

      <main className="container seo-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>›</span><span>Tips to Raise Your Credit Score</span>
        </nav>

        <div className="hero">
          <div className="tag">Improvement Plans</div>
          <h1>Tips to Raise Your Credit Score by 50, 100, or 150 Points</h1>
          <p>The right strategy depends on how much you want to improve and how fast. Here are <strong>goal-based action plans</strong> with realistic timelines and the specific steps that move the needle most.</p>
        </div>

        {goalPlans.map((plan) => (
          <section key={plan.goal}>
            <h2>{plan.goal} <span style={{ fontSize: "0.9rem", color: "var(--text-muted)", fontWeight: 400 }}>— {plan.timeline}</span></h2>
            <div className="card">
              <ol style={{ paddingLeft: "1.25rem", color: "var(--text-muted)" }}>
                {plan.steps.map((step, i) => (
                  <li key={i} style={{ marginBottom: "0.6rem" }}>{step}</li>
                ))}
              </ol>
            </div>
          </section>
        ))}

        <section>
          <h2>The 15/3 Payment Method</h2>
          <p>One of the most effective and underused tactics is timing your credit card payments strategically. Your card issuer reports your balance to credit bureaus on your <strong>statement closing date</strong>, not your due date. If you pay down your balance before the statement closes, your reported utilization is lower — even if you pay in full each month.</p>
          <p>The 15/3 method: make a payment <strong>15 days before</strong> your statement closes to reduce the balance that gets reported, then make a second payment <strong>3 days before</strong> for any new charges. This keeps reported utilization near zero regardless of how much you spend month to month.</p>
        </section>

        <section>
          <h2>Authorized User Strategy</h2>
          <p>Becoming an authorized user on a <strong>family member's or trusted friend's</strong> credit card can add years of positive history to your file instantly. The card's entire history — including its age, credit limit, and payment record — gets added to your report. Requirements for maximum benefit:</p>
          <ul>
            <li>The primary account holder must have a clean payment history (no lates)</li>
            <li>The card should have been open for 5+ years ideally</li>
            <li>Utilization on the account should be below 30%</li>
            <li>You don't need to actually use or even hold the card physically</li>
          </ul>
        </section>

        <section>
          <h2>Credit-Builder Loans</h2>
          <p>Credit-builder loans, offered by credit unions and fintechs like Self and Kikoff, work in reverse: the lender holds the money while you make payments, then releases the funds to you after all payments are made. Every on-time payment is reported to bureaus, building installment loan history without requiring existing credit. After 12 months of payments, expect a <strong>20–40 point improvement</strong> plus access to the saved funds.</p>
        </section>

        <section>
          <h2>What NOT to Do</h2>
          <ul>
            <li><strong>Don't close old accounts</strong> — closing reduces available credit and average account age</li>
            <li><strong>Don't apply for multiple cards at once</strong> — each hard inquiry costs 5–10 points</li>
            <li><strong>Don't max out new cards</strong> — high utilization cancels out any benefit from the new credit line</li>
            <li><strong>Don't pay a collection without negotiating deletion</strong> — paying without a pay-for-delete agreement may not improve FICO 8</li>
            <li><strong>Don't ignore small balances</strong> — a $23 unpaid medical bill can go to collections and tank your score</li>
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
