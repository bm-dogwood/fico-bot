import type { Metadata } from "next";
import Script from "next/script";
import {
  faqSchema,
  articleSchema,
  breadcrumbSchema,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Best Credit Cards by Credit Score Range (2025) — Poor to Excellent",
  description:
    "Find the best credit cards for your FICO score range. Whether you have poor, fair, good, or excellent credit, discover the top cards with the best rewards and lowest fees.",
  keywords:
    "credit cards by credit score, best credit cards poor credit, best credit cards good credit, credit card comparison credit score",
  alternates: { canonical: `${SITE_URL}/credit-card-comparison` },
  openGraph: {
    title: "Best Credit Cards by Credit Score Range (2025)",
    description:
      "Compare the best credit cards for every FICO score tier — from secured cards for rebuilding to premium travel rewards.",
    url: `${SITE_URL}/credit-card-comparison`,
  },
};

const faqs = [
  {
    question: "What credit card can I get with a 600 credit score?",
    answer:
      "With a 600 score (fair range), you can qualify for secured credit cards, store cards, and some entry-level unsecured cards like the Capital One Platinum. Secured cards require a deposit and are the best tool for rebuilding.",
  },
  {
    question: "What credit score do you need for a rewards credit card?",
    answer:
      "Most cash back and travel rewards cards require a score of 670+ (good credit). Premium cards like the Chase Sapphire Reserve or Amex Platinum typically require 720–750+.",
  },
  {
    question: "What is the easiest credit card to get approved for?",
    answer:
      "Secured credit cards have the easiest approval requirements and are available to consumers with poor or no credit history. The Discover it Secured and Capital One Secured Mastercard are popular starter options.",
  },
  {
    question: "Can I get a credit card with no credit history?",
    answer:
      "Yes. Secured cards, student credit cards, and store cards are designed for no-credit-history applicants. Some cards like Petal use bank account history instead of credit history for approval decisions.",
  },
];

const cardsByTier = [
  {
    tier: "Poor Credit (300–579)",
    color: "#f87171",
    description: "Focus: building/rebuilding credit with responsible use",
    cards: [
      {
        name: "Discover it® Secured",
        feature: "2% cash back at gas/restaurants, matches first-year rewards",
        annualFee: "$0",
        deposit: "$200 min",
      },
      {
        name: "Capital One Platinum Secured",
        feature: "Possible upgrade to unsecured after 6 months",
        annualFee: "$0",
        deposit: "$49–$200",
      },
      {
        name: "OpenSky® Secured Visa",
        feature: "No credit check required",
        annualFee: "$35",
        deposit: "$200 min",
      },
    ],
  },
  {
    tier: "Fair Credit (580–669)",
    color: "#f59e0b",
    description: "Focus: transitioning to unsecured cards and earning rewards",
    cards: [
      {
        name: "Capital One Platinum",
        feature: "No annual fee, automatic credit line review",
        annualFee: "$0",
        deposit: "None",
      },
      {
        name: "Credit One Bank® Platinum",
        feature: "1% cash back on eligible purchases",
        annualFee: "$0–$99",
        deposit: "None",
      },
      {
        name: "Petal® 2 Cash Back Visa®",
        feature: "1.5% cash back after 12 on-time payments",
        annualFee: "$0",
        deposit: "None",
      },
    ],
  },
  {
    tier: "Good Credit (670–739)",
    color: "#a3e635",
    description: "Focus: maximizing rewards and building toward premium cards",
    cards: [
      {
        name: "Chase Freedom Unlimited®",
        feature: "1.5% on all purchases, 5% on travel via Chase",
        annualFee: "$0",
        deposit: "None",
      },
      {
        name: "Capital One Quicksilver",
        feature: "1.5% unlimited cash back, no foreign transaction fees",
        annualFee: "$0",
        deposit: "None",
      },
      {
        name: "Citi Double Cash®",
        feature: "2% cash back (1% purchase + 1% payment)",
        annualFee: "$0",
        deposit: "None",
      },
    ],
  },
  {
    tier: "Very Good Credit (740–799)",
    color: "#34d399",
    description: "Focus: premium rewards, travel perks, and 0% APR offers",
    cards: [
      {
        name: "Chase Sapphire Preferred®",
        feature: "3x on dining, 2x on travel, 60,000-pt sign-up bonus",
        annualFee: "$95",
        deposit: "None",
      },
      {
        name: "American Express® Gold Card",
        feature: "4x at restaurants and U.S. supermarkets",
        annualFee: "$250",
        deposit: "None",
      },
      {
        name: "Wells Fargo Active Cash®",
        feature: "Unlimited 2% cash rewards on all purchases",
        annualFee: "$0",
        deposit: "None",
      },
    ],
  },
  {
    tier: "Exceptional Credit (800–850)",
    color: "#22d3ee",
    description:
      "Focus: maximum perks, luxury travel, and highest credit limits",
    cards: [
      {
        name: "Chase Sapphire Reserve®",
        feature: "$300 travel credit, 3x travel/dining, Priority Pass",
        annualFee: "$550",
        deposit: "None",
      },
      {
        name: "The Platinum Card® from Amex",
        feature: "5x on flights, 35+ airport lounges, $200 airline credit",
        annualFee: "$695",
        deposit: "None",
      },
      {
        name: "Capital One Venture X",
        feature: "2x on all purchases, $300 travel credit, 10x on hotels",
        annualFee: "$395",
        deposit: "None",
      },
    ],
  },
];

export default function CreditCardComparisonPage() {
  return (
    <>
      <Script
        id="schema-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />
      <Script
        id="schema-article"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleSchema({
              title: "Best Credit Cards by Credit Score Range",
              description:
                "Compare the best credit cards for every FICO credit score tier.",
              url: `${SITE_URL}/credit-card-comparison`,
            })
          ),
        }}
      />
      <Script
        id="schema-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: SITE_URL },
              {
                name: "Credit Card Comparison",
                url: `${SITE_URL}/credit-card-comparison`,
              },
            ])
          ),
        }}
      />

      <main className="container seo-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span>›</span>
          <span>Credit Cards by Score Range</span>
        </nav>

        <div className="hero">
          <div className="tag">Card Comparison</div>
          <h1>Best Credit Cards by Score Range</h1>
          <p>
            The right credit card depends on your{" "}
            <strong>current FICO score</strong>. Using a card matched to your
            score maximizes approval odds and rewards while protecting your
            credit profile.
          </p>
        </div>

        {cardsByTier.map((tier) => (
          <section key={tier.tier}>
            <h2 style={{ color: tier.color }}>{tier.tier}</h2>
            <p>{tier.description}</p>
            <table>
              <thead>
                <tr>
                  <th>Card</th>
                  <th>Key Feature</th>
                  <th>Annual Fee</th>
                  <th>Deposit</th>
                </tr>
              </thead>
              <tbody>
                {tier.cards.map((card) => (
                  <tr key={card.name}>
                    <td style={{ fontWeight: 600, color: "var(--text)" }}>
                      {card.name}
                    </td>
                    <td>{card.feature}</td>
                    <td>{card.annualFee}</td>
                    <td>{card.deposit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}

        <section>
          <h2>Pro Tips for Credit Card Applications</h2>
          <ul>
            <li>
              <strong>Check pre-approval offers</strong> — most issuers offer
              soft-pull pre-qualification that won't affect your score
            </li>
            <li>
              <strong>Space out applications</strong> — each application
              triggers a hard inquiry; wait 6+ months between applications
            </li>
            <li>
              <strong>Apply for cards that match your tier</strong> — applying
              for cards above your score range is the fastest way to accumulate
              hard inquiries with denials
            </li>
            <li>
              <strong>
                The best rewards card is useless if you carry a balance
              </strong>{" "}
              — if you pay interest, a low-APR card saves more than rewards
            </li>
            <li>
              <strong>Store cards have easier approval</strong> but higher APRs
              and limited utility; useful only if you shop there regularly
            </li>
          </ul>
        </section>

        <section aria-label="Frequently asked questions">
          <h2>Frequently Asked Questions</h2>
          {faqs.map((f) => (
            <div key={f.question} className="card">
              <h3 style={{ color: "var(--text)", marginBottom: "0.5rem" }}>
                {f.question}
              </h3>
              <p style={{ margin: 0 }}>{f.answer}</p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
