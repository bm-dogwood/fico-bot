"use client";

import { useMemo, useState } from "react";

type TplKey =
  | "late"
  | "mixed"
  | "unverified"
  | "identity"
  | "outdated"
  | "duplicate";

const TEMPLATES: Record<
  TplKey,
  { name: string; blurb: string; body: (v: Vars) => string }
> = {
  late: {
    name: "Inaccurate Late Payment",
    blurb:
      "Dispute a 30/60/90-day late mark you believe was reported in error.",
    body: (v) => `To Whom It May Concern,

I am writing to dispute the following information in my credit file. The item I am disputing is the late payment reported by ${v.creditor} on account ${v.account}, listed as a ${v.detail} late payment.

This information is inaccurate. I have made all payments on this account on time and have records to substantiate this. Per the Fair Credit Reporting Act §611, I am requesting that this item be investigated, verified, or removed from my file.

Please send me written confirmation of the result of your investigation within 30 days, along with an updated copy of my credit report.

Sincerely,
${v.name}
${v.address}
SSN (last 4): xxxx
DOB: ${v.dob}`,
  },
  mixed: {
    name: "Mixed File / Wrong Person",
    blurb:
      "An account or address that doesn't belong to you appears on your report.",
    body: (v) => `To Whom It May Concern,

I am disputing the following item that does not belong to me: ${v.detail}, reported under account ${v.account} from ${v.creditor}.

This is not my account. I have no record of opening, using, or being authorized on this tradeline. Under FCRA §611, please remove this item or provide verification, including the original signed application.

Sincerely,
${v.name}
${v.address}
SSN (last 4): xxxx
DOB: ${v.dob}`,
  },
  unverified: {
    name: "Unverifiable Collection",
    blurb: "Force the collection agency to validate the debt.",
    body: (v) => `To Whom It May Concern,

I am disputing the collection account from ${v.creditor}, account ${v.account}. ${v.detail}

Per FCRA §623 and FDCPA §809, I demand the furnisher provide verification of this debt, including the original creditor's contract bearing my signature, a complete account history, and proof of the chain of assignment. Until such time as this debt is validated, please remove this account from my credit report.

Sincerely,
${v.name}
${v.address}
SSN (last 4): xxxx
DOB: ${v.dob}`,
  },
  identity: {
    name: "Identity Theft Account",
    blurb: "Block accounts opened fraudulently in your name (FCRA §605B).",
    body: (v) => `To Whom It May Concern,

I am a victim of identity theft. The following account was opened without my authorization: ${v.creditor}, account ${v.account}. ${v.detail}

I have filed an FTC Identity Theft Report (attached) and a police report. Under FCRA §605B, I request immediate blocking of this information from my credit report.

Sincerely,
${v.name}
${v.address}
SSN (last 4): xxxx
DOB: ${v.dob}`,
  },
  outdated: {
    name: "Obsolete Information (>7 years)",
    blurb: "Most negatives must drop after 7 years; bankruptcies after 10.",
    body: (v) => `To Whom It May Concern,

The following item exceeds the 7-year reporting limit established by FCRA §605: ${v.creditor}, account ${v.account}, ${v.detail}.

Please remove this obsolete information from my credit file immediately.

Sincerely,
${v.name}
${v.address}
SSN (last 4): xxxx
DOB: ${v.dob}`,
  },
  duplicate: {
    name: "Duplicate Tradeline",
    blurb:
      "Same debt reported twice — once by original creditor, once by collector.",
    body: (v) => `To Whom It May Concern,

The account ${v.account} from ${v.creditor} appears to be a duplicate listing. ${v.detail}

This is artificially inflating my reported debt. Please investigate and remove the duplicate entry per FCRA §611.

Sincerely,
${v.name}
${v.address}
SSN (last 4): xxxx
DOB: ${v.dob}`,
  },
};

type Vars = {
  name: string;
  address: string;
  dob: string;
  bureau: "Equifax" | "Experian" | "TransUnion";
  creditor: string;
  account: string;
  detail: string;
};

const DEFAULT_V: Vars = {
  name: "[YOUR FULL NAME]",
  address: "[YOUR ADDRESS]",
  dob: "MM/DD/YYYY",
  bureau: "Experian",
  creditor: "[CREDITOR]",
  account: "[ACCOUNT NUMBER]",
  detail: "[DETAILS]",
};

const ADDRESSES: Record<Vars["bureau"], string> = {
  Equifax:
    "Equifax Information Services LLC\nP.O. Box 740256\nAtlanta, GA 30374",
  Experian: "Experian\nP.O. Box 4500\nAllen, TX 75013",
  TransUnion: "TransUnion Consumer Solutions\nP.O. Box 2000\nChester, PA 19016",
};

export default function DisputesPage() {
  const [key, setKey] = useState<TplKey>("late");
  const [v, setV] = useState<Vars>(DEFAULT_V);
  const tpl = TEMPLATES[key];
  const date = useMemo(
    () =>
      new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    []
  );
  const letter = `${date}\n\n${
    ADDRESSES[v.bureau]
  }\n\nRe: Dispute of inaccurate information\n\n${tpl.body(v)}`;

  function copy() {
    void navigator.clipboard.writeText(letter);
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <header className="max-w-3xl">
        <div className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
          / DISPUTE LAB
        </div>
        <h1 className="font-display text-6xl mt-2">
          Compose. Send. Wait 30 days.
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Templates citing the relevant FCRA section. Mail certified with return
          receipt — bureaus must respond within 30 days, with a 15-day extension
          allowed.
        </p>
      </header>

      <div className="mt-12 grid lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-4 space-y-2">
          <div className="font-mono text-xs tracking-widest text-muted-foreground mb-3">
            CHOOSE A TEMPLATE
          </div>
          {(Object.keys(TEMPLATES) as TplKey[]).map((k) => (
            <button
              key={k}
              onClick={() => setKey(k)}
              className={`w-full text-left p-4 rounded-xl border transition-colors ${
                k === key
                  ? "border-gold bg-card"
                  : "border-border bg-card/40 hover:border-gold/40"
              }`}
            >
              <div className="font-display text-lg">{TEMPLATES[k].name}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {TEMPLATES[k].blurb}
              </div>
            </button>
          ))}

          <div className="mt-8 rounded-xl border border-border bg-card/40 p-5 space-y-3">
            <div className="font-mono text-xs tracking-widest text-muted-foreground">
              YOUR DETAILS
            </div>
            <Input
              label="Full name"
              value={v.name}
              on={(x) => setV({ ...v, name: x })}
            />
            <Input
              label="Mailing address"
              value={v.address}
              on={(x) => setV({ ...v, address: x })}
            />
            <Input
              label="Date of birth"
              value={v.dob}
              on={(x) => setV({ ...v, dob: x })}
            />
            <div>
              <label className="font-mono text-[10px] tracking-widest text-muted-foreground">
                BUREAU
              </label>
              <select
                value={v.bureau}
                onChange={(e) =>
                  setV({ ...v, bureau: e.target.value as Vars["bureau"] })
                }
                className="mt-1 w-full bg-input rounded-md px-3 h-9 border border-border"
              >
                <option>Equifax</option>
                <option>Experian</option>
                <option>TransUnion</option>
              </select>
            </div>
            <Input
              label="Creditor / furnisher"
              value={v.creditor}
              on={(x) => setV({ ...v, creditor: x })}
            />
            <Input
              label="Account number"
              value={v.account}
              on={(x) => setV({ ...v, account: x })}
            />
            <Input
              label="Specific detail to dispute"
              value={v.detail}
              on={(x) => setV({ ...v, detail: x })}
              multiline
            />
          </div>
        </aside>

        <section className="lg:col-span-8">
          <div className="rounded-2xl border border-border bg-[oklch(0.98_0.01_95)] text-[oklch(0.18_0.02_160)] p-10 shadow-card font-mono text-sm leading-relaxed whitespace-pre-wrap min-h-[600px]">
            {letter}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={copy}
              className="px-5 h-10 rounded-md bg-gold text-[var(--ink)] font-semibold hover:opacity-90"
            >
              Copy Letter
            </button>
            <a
              href={`data:text/plain;charset=utf-8,${encodeURIComponent(
                letter
              )}`}
              download={`dispute-${key}.txt`}
              className="px-5 h-10 rounded-md border border-border hover:border-gold inline-flex items-center"
            >
              Download .txt
            </a>
            <a
              href={`mailto:?subject=Credit dispute&body=${encodeURIComponent(
                letter
              )}`}
              className="px-5 h-10 rounded-md border border-border hover:border-gold inline-flex items-center"
            >
              Email to self
            </a>
          </div>
          <p className="mt-6 text-xs text-muted-foreground font-mono">
            FCRA §611 · §605B · §623 · FDCPA §809 — This is educational, not
            legal advice.
          </p>
        </section>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  on,
  multiline,
}: {
  label: string;
  value: string;
  on: (x: string) => void;
  multiline?: boolean;
}) {
  return (
    <div>
      <label className="font-mono text-[10px] tracking-widest text-muted-foreground">
        {label.toUpperCase()}
      </label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => on(e.target.value)}
          rows={3}
          className="mt-1 w-full bg-input rounded-md px-3 py-2 border border-border text-sm"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => on(e.target.value)}
          className="mt-1 w-full bg-input rounded-md px-3 h-9 border border-border text-sm"
        />
      )}
    </div>
  );
}
