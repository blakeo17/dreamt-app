"use client";

/**
 * Shared waitlist count for the two pills on the page.
 *
 * `null` means "we don't have a real number" — the pill stays hidden rather
 * than showing a placeholder or 0.
 */

const POLL_MS = 15_000;

// Where the pill sits in the hero entrance sequence: just after the sub line.
const HERO_ENTRANCE_MS = 1150;

let count: number | null = null;
let heroDelayMs: number | null = null;
const listeners = new Set<() => void>();

export function getCount() {
  return count;
}

/**
 * How long the hero pill should wait before rising in. Pinned to the moment
 * the first count landed, so the pill keeps its place in the entrance sequence
 * instead of starting a fresh 1.15s delay whenever the fetch happens to
 * resolve. Null until we have a count.
 */
export function getHeroDelayMs() {
  return heroDelayMs;
}

export function setCount(next: number | null) {
  if (next === count) return;
  if (next !== null && (!Number.isFinite(next) || next < 0)) return;

  if (heroDelayMs === null && next !== null) {
    const elapsed = typeof performance !== "undefined" ? performance.now() : 0;
    heroDelayMs = Math.max(0, HERO_ENTRANCE_MS - elapsed);
  }

  count = next;
  listeners.forEach((l) => l());
}

/** Someone just signed up on this page — move their number now, don't wait. */
export function bumpCount() {
  if (count !== null) setCount(count + 1);
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

async function fetchCount() {
  try {
    const res = await fetch("/api/waitlist-count", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (typeof data?.count === "number") setCount(data.count);
  } catch {
    // Leave the last known number in place; if we never had one the pill
    // simply stays hidden.
  }
}

let started = false;

/**
 * Reads the total on load, then re-checks every 15s so it ticks up live.
 * Safe to call from every pill — only the first call does the work.
 */
export function startWaitlistCount() {
  if (started) return;
  started = true;

  void fetchCount();
  setInterval(() => void fetchCount(), POLL_MS);
}
