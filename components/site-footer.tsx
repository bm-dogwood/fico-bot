// components/layout/site-footer.tsx
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6 text-sm text-muted-foreground">
        <div>
          <div className="font-display text-foreground text-lg">FICO.BOT</div>
          <p className="mt-2">
            Independent credit education. Not affiliated with Fair Isaac
            Corporation.
          </p>
        </div>
        <div>
          <div className="text-foreground font-semibold mb-2">Tools</div>
          <ul className="space-y-1">
            <li>
              <Link href="/simulator" className="hover:text-foreground">
                What-if Simulator
              </Link>
            </li>
            <li>
              <Link href="/improve" className="hover:text-foreground">
                Score Boost Playbook
              </Link>
            </li>
            <li>
              <Link href="/cards" className="hover:text-foreground">
                Card Matcher
              </Link>
            </li>
            <li>
              <Link href="/disputes" className="hover:text-foreground">
                Dispute Templates
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-foreground font-semibold mb-2">Field Notes</div>
          <p>Built for borrowers who'd rather model the move than guess it.</p>
          <p className="mt-3 font-mono text-xs">
            © {new Date().getFullYear()} FICO.BOT // v1.0
          </p>
        </div>
      </div>
    </footer>
  );
}
