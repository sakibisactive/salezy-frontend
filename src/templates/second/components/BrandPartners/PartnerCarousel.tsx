"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Partner } from "@/templates/second/types/partners";

/**
 * Infinite marquee of partner logos.
 *
 * Driven entirely by the `partners` prop — the previous version hardcoded nine
 * icon components, so a partner added in the backend could never appear here.
 */

const ITEM_WIDTH = 84;
const INTERVAL_MS = 2200;
/** Repeat the list so the track never runs out while scrolling either way. */
const REPEATS = 5;

interface PartnerCarouselProps {
  partners: Partner[];
}

export default function PartnerCarousel({ partners }: PartnerCarouselProps) {
  const count = partners.length;
  const startIndex = count * 2;

  const [activeIdx, setActiveIdx] = useState(startIndex);
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    if (count === 0) return;
    const timer = setInterval(() => setActiveIdx((prev) => prev - 1), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [count]);

  // Jump forward by one full cycle once the track nears its start, without a
  // visible transition, to fake an endless loop.
  useEffect(() => {
    if (count === 0 || activeIdx > count) return;
    const timeout = setTimeout(() => {
      setIsTransitioning(false);
      setActiveIdx((prev) => prev + count);
    }, 950);
    return () => clearTimeout(timeout);
  }, [activeIdx, count]);

  useEffect(() => {
    if (isTransitioning) return;
    const frame = requestAnimationFrame(() => setIsTransitioning(true));
    return () => cancelAnimationFrame(frame);
  }, [isTransitioning]);

  if (count === 0) return null;

  const track = Array.from({ length: REPEATS }, () => partners).flat();

  return (
    <div className="relative flex h-32 w-full max-w-[900px] items-center justify-center overflow-hidden py-4 sm:h-36">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        aria-hidden="true"
      >
        <div className="h-16 w-16 rounded-full border border-teal-500/40 bg-[#052233] ring-4 ring-teal-500/10 shadow-[0_0_35px_rgba(5,34,51,0.95),0_0_20px_rgba(20,184,166,0.35)] transition-all sm:h-20 sm:w-20" />
      </div>

      <div className="absolute left-1/2 top-1/2 z-10 flex -translate-y-1/2 items-center">
        <div
          className="flex items-center"
          style={{
            transform: `translateX(-${activeIdx * ITEM_WIDTH + ITEM_WIDTH / 2}px)`,
            transition: isTransitioning ? "transform 900ms cubic-bezier(0.25, 1, 0.5, 1)" : "none",
          }}
        >
          {track.map((partner, idx) => {
            const dist = Math.abs(idx - activeIdx);
            let scaleClass = "scale-[0.55] opacity-20";
            if (dist === 0)
              scaleClass = "scale-[1.25] opacity-100 z-20 drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]";
            else if (dist === 1) scaleClass = "scale-[0.95] opacity-75 z-10";
            else if (dist === 2) scaleClass = "scale-[0.80] opacity-50";
            else if (dist === 3) scaleClass = "scale-[0.65] opacity-30";

            const logo = (
              <Image
                src={partner.logoSrc}
                alt={partner.name}
                width={48}
                height={48}
                className="h-10 w-10 object-contain sm:h-12 sm:w-12"
              />
            );

            return (
              <div
                key={`${partner.id}-${idx}`}
                style={{ width: `${ITEM_WIDTH}px` }}
                className="flex shrink-0 items-center justify-center"
              >
                <div className={`transition-all duration-700 ease-in-out ${scaleClass}`}>
                  {partner.href ? (
                    <Link href={partner.href} aria-label={partner.name} tabIndex={dist === 0 ? 0 : -1}>
                      {logo}
                    </Link>
                  ) : (
                    logo
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
