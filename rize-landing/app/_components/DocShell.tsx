import Link from "next/link";
import type { ReactNode } from "react";

/**
 * The chrome shared by the Privacy Policy and the Terms of Service.
 */
export function DocShell({
  heading,
  updated,
  intro,
  children,
}: {
  heading: ReactNode;
  updated: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="doc">
      <header className="top">
        <Link className="back" href="/">
          ← Back to RiZe
        </Link>
        <Link className="logo" href="/" aria-label="RiZe home">
          Ri<i>Z</i>e
        </Link>
      </header>

      <main>
        <div className="hero">
          <div className="eyebrow">LEGAL</div>
          <h1>{heading}</h1>
          <div className="updated">{updated}</div>
        </div>

        <p className="intro">{intro}</p>

        {children}

        <div className="foot">RiZe · © 2026 Newbury AI LLC</div>
      </main>
    </div>
  );
}
