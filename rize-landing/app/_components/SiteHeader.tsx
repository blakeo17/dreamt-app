"use client";

import { useEffect, useState } from "react";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    function frame() {
      setScrolled(window.scrollY > 10);
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    frame();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "scrolled" : undefined}>
      <div className="wrap">
        <a className="logo" href="#top" aria-label="RiZe home">
          Ri<b>Z</b>e
        </a>
        <a className="navcta" href="#join">
          Join the waitlist
        </a>
      </div>
    </header>
  );
}
