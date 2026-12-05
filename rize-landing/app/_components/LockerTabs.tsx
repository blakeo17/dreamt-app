"use client";

import Image from "next/image";
import { useState } from "react";

const TABS = [
  {
    label: "Climber",
    src: "/app/locker_climber.jpg",
    alt: "Locker, Climber tab: body, skin and hair",
  },
  {
    label: "Outfit",
    src: "/app/locker_outfit.jpg",
    alt: "Locker, Outfit tab: jackets and colors",
  },
  {
    label: "Gear",
    src: "/app/locker_gear.jpg",
    alt: "Locker, Gear tab: helmets and packs",
  },
];

const OPENS_ON = 1; // the Outfit tab, as the design opens
const SIZES = "(max-width: 461px) 52vw, (max-width: 820px) 240px, 300px";

export function LockerTabs() {
  const [active, setActive] = useState(OPENS_ON);

  return (
    <div className="phone glow">
      <div className="screen">
        <div className="lk">
          {TABS.map((tab, i) => (
            <Image
              key={tab.src}
              className={i === active ? "on" : undefined}
              src={tab.src}
              alt={tab.alt}
              fill
              sizes={SIZES}
              quality={95}
            />
          ))}
          {/* Sits over the app's own tab bar, so only those three strips
              respond to a tap. Nothing else on the screen is live. */}
          <div className="lktabs" role="tablist" aria-label="Locker tabs">
            {TABS.map((tab, i) => (
              <button
                key={tab.label}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={tab.label}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
