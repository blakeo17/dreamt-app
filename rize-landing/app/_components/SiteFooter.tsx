import Link from "next/link";

type Current = "support" | "privacy" | "terms";

export function SiteFooter({ current }: { current?: Current }) {
  return (
    <footer>
      <span>RiZe · © 2026 Newbury AI LLC</span>
      <div className="links">
        <Link
          href="/support"
          aria-current={current === "support" ? "page" : undefined}
        >
          Support
        </Link>
        <Link
          href="/privacy"
          aria-current={current === "privacy" ? "page" : undefined}
        >
          Privacy
        </Link>
        <Link
          href="/terms"
          aria-current={current === "terms" ? "page" : undefined}
        >
          Terms
        </Link>
      </div>
    </footer>
  );
}
