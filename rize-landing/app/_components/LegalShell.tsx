import Link from "next/link";
import type { ReactNode } from "react";

/**
 * The support page's chrome. Privacy and Terms have their own design and use
 * DocShell instead.
 */
export function LegalShell({ children }: { children: ReactNode }) {
  return (
    <div className="legal">
      <header>
        <div className="wrap">
          <Link className="back" href="/">
            <span aria-hidden="true">←</span> Back to RiZe
          </Link>
          <Link className="logo" href="/" aria-label="RiZe home">
            Ri<b>Z</b>e
          </Link>
        </div>
      </header>

      <main className="wrap">{children}</main>

      <footer>
        <span>RiZe · © 2026 Newbury AI LLC</span>
        <div className="links">
          <Link href="/support" aria-current="page">
            Support
          </Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </footer>
    </div>
  );
}
