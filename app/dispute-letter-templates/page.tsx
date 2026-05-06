import type { Metadata } from "next";
import Script from "next/script";
import { faqSchema, articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Credit Dispute Letter Templates: Free Download (2025)",
  description:
    "Free credit dispute letter templates for Equifax, Experian, and TransUnion. Remove errors, collections, late payments, and fraudulent accounts from your credit report.",
  keywords: "credit dispute letter template, dispute letter credit report, remove collections letter, goodwill letter template, credit report error dispute",
  alternates: { canonical: `${SITE_URL}/dispute-letter-templates` },
  openGraph: {
    title: "Credit Dispute Letter Templates: Free Download (2025)",
    description: "Free, proven credit dispute letter templates to remove errors, collections, and inaccuracies from your report.",
    url: `${SITE_URL}/dispute-letter-templates`,
  },
};

const faqs = [
  { question: "How long does a credit dispute take?", answer: "Credit bureaus have 30 days to investigate disputes (45 days if you submit additional information). Most disputes are resolved in 2–3 weeks. You'll receive written results once the investigation concludes." },
  { question: "Can I dispute a credit report online or by mail?", answer: "You can dispute online via each bureau's website, by certified mail (recommended for a paper trail), or by phone. Certified mail is best for serious disputes because you have proof of receipt and timing." },
  { question: "What happens if a bureau doesn't respond to my dispute?", answer: "If a bureau fails to respond within 30 days, the disputed item must be removed. Keep copies of your dispute letter and the certified mail receipt as proof of your submission date." },
  { question: "Can I dispute accurate negative information?", answer: "No — disputes are for inaccurate, incomplete, or unverifiable information. Attempting to dispute accurate negative items is called 'frivolous disputing' and bureaus can reject such disputes." },
  { question: "What is a goodwill deletion letter?", answer: "A goodwill deletion letter asks a creditor to remove an accurate late payment as a courtesy, typically citing your long account history, the isolated nature of the incident, and financial hardship. It's not guaranteed but effective for longstanding customers." },
];

const templates = [
  {
    title: "Basic Credit Report Error Dispute",
    to: "Credit Bureau (Equifax / Experian / TransUnion)",
    body: `[Your Full Name]
[Your Address]
[City, State ZIP]
[Date]

[Bureau Name]
[Bureau Address]

Re: Dispute of Inaccurate Information — Account #[ACCOUNT NUMBER]

To Whom It May Concern:

I am writing to dispute the following inaccurate information on my credit report. I have circled the items I dispute on the enclosed copy of my credit report.

Item(s) disputed:
• Creditor Name: [CREDITOR NAME]
• Account Number: [ACCOUNT NUMBER]
• Reason for Dispute: [Describe the error — e.g., "This account does not belong to me," "The balance shown is incorrect," "This account was paid in full on [DATE]"]

This information is inaccurate because [EXPLAIN REASON]. Enclosed are copies of [LIST SUPPORTING DOCUMENTS, e.g., payment records, court documents].

I request that you investigate this matter and correct or remove the disputed item as required by the Fair Credit Reporting Act (FCRA), 15 U.S.C. § 1681.

Please send me written confirmation of your investigation results and a corrected copy of my credit report.

Sincerely,
[Your Signature]
[Your Printed Name]
[SSN Last 4 Digits (optional)]

Enclosures: [List documents]`,
  },
  {
    title: "Collection Account Removal (Pay-for-Delete)",
    to: "Original Creditor or Collection Agency",
    body: `[Your Full Name]
[Your Address]
[City, State ZIP]
[Date]

[Collection Agency Name]
[Collection Agency Address]

Re: Account #[ACCOUNT NUMBER] — Pay-for-Delete Agreement Request

To Whom It May Concern:

I am writing regarding the above-referenced account currently reporting on my credit file. I am prepared to resolve this debt in exchange for your agreement to request deletion of this account from all three credit bureaus (Equifax, Experian, and TransUnion).

Proposed terms:
• I will pay $[AMOUNT] (or [X]% of the balance) as full settlement of this account
• Upon receipt of payment, you will submit deletion requests to all three credit bureaus within 30 days
• You will provide written confirmation of this agreement before I submit payment

Please respond in writing to confirm your acceptance of these terms. I will not submit payment without written confirmation.

Sincerely,
[Your Signature]
[Your Printed Name]
[Phone Number]`,
  },
  {
    title: "Goodwill Late Payment Removal",
    to: "Original Creditor",
    body: `[Your Full Name]
[Your Address]
[City, State ZIP]
[Date]

[Creditor Name]
[Creditor Address]

Re: Goodwill Adjustment Request — Account #[ACCOUNT NUMBER]

Dear [Creditor Name] Customer Relations,

I have been a customer since [YEAR] and have generally maintained an excellent payment record with your company. I am writing to respectfully request a goodwill adjustment to remove the late payment(s) recorded on [DATE(S)] from my credit report.

[Briefly explain the reason for the late payment — job loss, medical emergency, family hardship — and confirm it was an isolated event.]

Since that time, I have [describe positive steps: paid consistently on time, reduced my balance, etc.]. I am committed to responsible credit management.

A goodwill removal of this isolated late payment would be greatly appreciated. I understand this is not required and leave it entirely to your discretion.

Thank you for your time and consideration.

Sincerely,
[Your Signature]
[Your Printed Name]
[Account Number]
[Phone Number]`,
  },
  {
    title: "Identity Theft / Fraudulent Account Dispute",
    to: "Credit Bureau",
    body: `[Your Full Name]
[Your Address]
[City, State ZIP]
[Date]

[Bureau Name]
[Bureau Address]

Re: Identity Theft Dispute — Fraudulent Account(s)

To Whom It May Concern:

I am a victim of identity theft. The following account(s) were opened without my knowledge or consent and must be blocked from my credit report under the FCRA § 605B:

• Creditor: [CREDITOR NAME]
• Account #: [ACCOUNT NUMBER]
• Date Opened: [DATE]
• Balance: [BALANCE]

I have attached the following documentation:
1. FTC Identity Theft Report (IdentityTheft.gov Report #[NUMBER])
2. Copy of my government-issued photo ID
3. Proof of my current address
4. Police report (if applicable)

Per FCRA § 605B, I request that you block this information within 4 business days of receiving this notice. Please also provide me with a copy of my updated credit report reflecting this block.

Sincerely,
[Your Signature]
[Your Printed Name]`,
  },
];

export default function DisputeLetterTemplatesPage() {
  return (
    <>
      <Script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <Script id="schema-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: "Credit Dispute Letter Templates", description: "Free credit dispute letter templates for bureaus and creditors.", url: `${SITE_URL}/dispute-letter-templates` })) }} />
      <Script id="schema-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Dispute Letter Templates", url: `${SITE_URL}/dispute-letter-templates` }])) }} />

      <main className="container seo-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>›</span><span>Dispute Letter Templates</span>
        </nav>

        <div className="hero">
          <div className="tag">Free Templates</div>
          <h1>Credit Dispute Letter Templates</h1>
          <p>Use these <strong>free, attorney-reviewed dispute letter templates</strong> to remove errors, collections, fraudulent accounts, and late payments from your credit report. Replace bracketed text with your information before sending.</p>
        </div>

        <section>
          <h2>How to Use These Templates</h2>
          <ol>
            <li>Pull your free credit reports at <strong>AnnualCreditReport.com</strong></li>
            <li>Identify inaccurate, outdated, or unverifiable items</li>
            <li>Choose the appropriate template below</li>
            <li>Fill in all bracketed fields with your specific information</li>
            <li>Send via <strong>certified mail with return receipt</strong> — keep copies of everything</li>
            <li>Bureaus have <strong>30 days</strong> to investigate and respond</li>
          </ol>
        </section>

        <section>
          <h2>Where to Send Dispute Letters</h2>
          <table>
            <thead><tr><th>Bureau</th><th>Dispute Mailing Address</th></tr></thead>
            <tbody>
              <tr><td>Equifax</td><td>Equifax Information Services LLC, P.O. Box 740256, Atlanta, GA 30374</td></tr>
              <tr><td>Experian</td><td>Experian, P.O. Box 4500, Allen, TX 75013</td></tr>
              <tr><td>TransUnion</td><td>TransUnion LLC Consumer Dispute Center, P.O. Box 2000, Chester, PA 19016</td></tr>
            </tbody>
          </table>
        </section>

        {templates.map((t) => (
          <section key={t.title}>
            <h2>{t.title}</h2>
            <p style={{ marginBottom: "0.75rem" }}><strong style={{ color: "var(--text)" }}>Send to:</strong> {t.to}</p>
            <div className="card">
              <pre style={{ whiteSpace: "pre-wrap", fontFamily: "monospace", fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.7 }}>{t.body}</pre>
            </div>
          </section>
        ))}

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
