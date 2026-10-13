"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import {
  getCount,
  getHeroDelayMs,
  startWaitlistCount,
  subscribe,
} from "../_lib/waitlistCount";

export function WaitlistCount() {
  const count = useSyncExternalStore(
    subscribe,
    getCount,
    () => null // server render: nothing until we have a real number
  );

  useEffect(() => {
    startWaitlistCount();
  }, []);

  if (count === null) return null;
  return <CountPill count={count} />;
}

function CountPill({ count }: { count: number }) {
  // The number we first showed. Anything after that is a live change and gets
  // the slide-up and gold flash.
  const [firstCount] = useState(count);
  const isUpdate = count !== firstCount;

  const delay = getHeroDelayMs();

  return (
    <p
      className="wlcount"
      role="status"
      aria-live="polite"
      style={
        delay === null
          ? undefined
          : ({ "--wl-delay": `${delay}ms` } as CSSProperties)
      }
    >
      <span className="dot" aria-hidden="true" />
      <span>
        Join{" "}
        <b key={count} className={isUpdate ? "n bump" : "n"}>
          {count.toLocaleString("en-US")}
        </b>{" "}
        others on the waitlist
      </span>
    </p>
  );
}
