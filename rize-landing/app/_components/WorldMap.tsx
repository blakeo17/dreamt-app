"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const WORLDS = [
  { src: "/app/w_meadow.jpg", alt: "World 1: The Meadow" },
  { src: "/app/w_mesa.jpg", alt: "World 2: The Mesa" },
  { src: "/app/w_seacliffs.jpg", alt: "World 3: The Sea Cliffs" },
  { src: "/app/w_spires.jpg", alt: "World 4: The Spires" },
  { src: "/app/w_pines.jpg", alt: "World 5: The Pines" },
  { src: "/app/w_volcano.jpg", alt: "World 6: The Volcano" },
  { src: "/app/w_jungle.jpg", alt: "World 7: The Jungle" },
  { src: "/app/w_glacier.jpg", alt: "World 8: The Glacier" },
  { src: "/app/w_crystals.jpg", alt: "World 9: The Crystals" },
  { src: "/app/w_aurora.jpg", alt: "World 10: The Aurora" },
  { src: "/app/w_falls.jpg", alt: "World 11: The Falls" },
  { src: "/app/w_whitepeak.jpg", alt: "World 12: The White Peak" },
  { src: "/app/w_summit.jpg", alt: "World 13: The Summit" },
];

const START = 4; // open on World 5
const SIZES = "(max-width: 460px) 50vw, (max-width: 820px) 230px, 300px";

export function WorldMap() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(START);

  // The resize handler needs the current world without re-subscribing.
  const indexRef = useRef(START);
  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  // Snap has to come off for an instant jump, or the browser animates it.
  const jump = useCallback((k: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.scrollSnapType = "none";
    track.scrollLeft = track.clientWidth * k;
    track.style.scrollSnapType = "";
  }, []);

  const go = useCallback((k: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(WORLDS.length - 1, k));
    track.scrollTo({ left: track.clientWidth * next, behavior: "smooth" });
    setIndex(next);
  }, []);

  useEffect(() => {
    jump(START);

    // Late-loading images can shift the track; land on World 5 again.
    if (document.readyState === "complete") return;
    const onLoad = () => jump(indexRef.current);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, [jump]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let timer: number | undefined;
    function onScroll() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!track) return;
        setIndex(Math.round(track.scrollLeft / track.clientWidth));
      }, 60);
    }
    function onResize() {
      jump(indexRef.current);
    }

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [jump]);

  return (
    <div className="worlds">
      <div className="phone glow">
        <div className="screen">
          <div
            className="track"
            ref={trackRef}
            tabIndex={0}
            aria-label="Your worlds, 1 to 13"
          >
            {WORLDS.map((world) => (
              <Image
                key={world.src}
                src={world.src}
                alt={world.alt}
                width={780}
                height={1688}
                sizes={SIZES}
                quality={95}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mapnav">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous world"
        >
          ‹
        </button>
        <span aria-live="polite">
          World {index + 1} of {WORLDS.length}
        </span>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === WORLDS.length - 1}
          aria-label="Next world"
        >
          ›
        </button>
      </div>
    </div>
  );
}
