import { NextResponse } from "next/server";

// The live waitlist number, read from Loops — no database involved.
//
// Every new contact on the RIZE list is sent the confirmation email exactly
// once by workflow cmu1vjwwu07dp0jy5t70m4hi5, node n4. So that node's `sends`
// is the number of people who have joined, and:
//
//   count = WAITLIST_OFFSET + sends
//
// WAITLIST_OFFSET was calibrated once so the pill reads 457 at launch:
// sends was 220 on 2026-10-12, so the offset is 457 - 220 = 237.
// Override with the WAITLIST_OFFSET env var to recalibrate without a deploy.

const WORKFLOW_ID = "cmu1vjwwu07dp0jy5t70m4hi5";
const NODE_ID = "n4";
const METRICS_URL = `https://app.loops.so/api/v1/workflows/${WORKFLOW_ID}/nodes/${NODE_ID}/metrics`;

const DEFAULT_OFFSET = 237;
const CACHE_MS = 10_000;
const UPSTREAM_TIMEOUT_MS = 5_000;

function offset() {
  const fromEnv = Number(process.env.WAITLIST_OFFSET);
  return Number.isFinite(fromEnv) ? fromEnv : DEFAULT_OFFSET;
}

// Cached per instance so a burst of visitors doesn't hammer the Loops API.
let cache: { count: number; at: number } | null = null;

function ok(count: number) {
  return NextResponse.json(
    { count },
    {
      headers: {
        "Cache-Control": "public, s-maxage=10, stale-while-revalidate=30",
      },
    }
  );
}

export async function GET() {
  const key = process.env.LOOPS_API_KEY;
  if (!key) {
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }

  const now = Date.now();
  if (cache && now - cache.at < CACHE_MS) return ok(cache.count);

  try {
    const res = await fetch(METRICS_URL, {
      headers: { Authorization: `Bearer ${key}` },
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    if (!res.ok) throw new Error(`Loops responded ${res.status}`);

    const data: unknown = await res.json();
    const sends = (data as { sends?: unknown } | null)?.sends;
    if (typeof sends !== "number" || !Number.isFinite(sends)) {
      throw new Error("no numeric `sends` in Loops response");
    }

    const count = offset() + sends;
    cache = { count, at: now };
    return ok(count);
  } catch (err) {
    console.error("waitlist-count:", err instanceof Error ? err.message : err);
    // Prefer the last real number we saw over hiding the pill. Only when we
    // have never had one do we fail, and the pill stays hidden.
    if (cache) return ok(cache.count);
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }
}
