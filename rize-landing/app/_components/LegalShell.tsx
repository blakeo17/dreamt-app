import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";

type Current = "support" | "privacy" | "terms";

export function LegalShell({
  current,
  children,
}: {
  current: Current;
  children: ReactNode;
}) {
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

      <SiteFooter current={current} />
    </div>
  );
}
