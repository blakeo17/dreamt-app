import Link from "next/link";

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="ftop">
          <div
            className="fsocial"
            role="navigation"
            aria-label="RiZe on social"
          >
            <a
              href="https://www.instagram.com/tryrize.app/"
              target="_blank"
              rel="noopener"
              aria-label="RiZe on Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@tryrize.app"
              target="_blank"
              rel="noopener"
              aria-label="RiZe on TikTok"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.2c-1.5.1-2.9-.4-4-1.1v6.3c0 3.4-2.6 5.9-5.9 5.9S4.8 18.6 4.8 15.3c0-3.6 3.2-6.3 6.8-5.7v3.3c-1.6-.5-3.5.6-3.5 2.4 0 1.4 1.1 2.6 2.6 2.6 1.6 0 2.7-1.1 2.7-3V3h3.2z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="fbot">
          <span>© 2026 Newbury AI LLC</span>
          <div className="flinks">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/support">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
