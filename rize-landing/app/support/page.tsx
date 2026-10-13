import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "../_components/LegalShell";

export const metadata: Metadata = {
  title: "RiZe Support",
  description: "Get help with RiZe.",
};

export default function SupportPage() {
  return (
    <LegalShell current="support">
      <div className="top">
        <p className="eyebrow">Support</p>
        <h1>
          We&rsquo;ve got <em>you.</em>
        </h1>
        <p className="lede">
          Questions, feedback, or something broken? Reach out and we&rsquo;ll
          get back to you.
        </p>
      </div>

      <div className="card">
        <h2>Contact us</h2>
        <p>We&rsquo;d love to hear from you.</p>
        <a className="btn" href="mailto:support@tryrize.app">
          support@tryrize.app
        </a>
      </div>

      <p className="note">Typical response time: 1–2 business days</p>

      <nav className="quick" aria-label="More help">
        <Link href="/privacy">
          Privacy Policy <span>→</span>
        </Link>
        <Link href="/terms">
          Terms of Service <span>→</span>
        </Link>
      </nav>
    </LegalShell>
  );
}
