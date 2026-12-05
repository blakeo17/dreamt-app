"use client";

import { useEffect } from "react";

/**
 * Fades every `.rv` block up as it scrolls into view, matching the reveal
 * script in the design file. If the browser has no IntersectionObserver, or
 * the reader asked for less motion, everything is simply shown.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv"));

    const showAll = () => els.forEach((el) => el.classList.add("in"));

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      showAll();
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.15 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
