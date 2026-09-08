"use client";

import { useEffect, useState } from "react";
import {
  PartnerIcon01,
  PartnerIcon02,
  PartnerIcon03,
  PartnerIcon04,
  PartnerIcon05,
  PartnerIcon06,
  PartnerIcon07,
  PartnerIcon08,
  PartnerIcon09,
} from "./icons";

const BASE_ICONS = [
  PartnerIcon01,
  PartnerIcon02,
  PartnerIcon03,
  PartnerIcon04,
  PartnerIcon05,
  PartnerIcon06,
  PartnerIcon07,
  PartnerIcon08,
  PartnerIcon09,
];

const ICONS = [...BASE_ICONS, ...BASE_ICONS, ...BASE_ICONS, ...BASE_ICONS, ...BASE_ICONS];
const COUNT = BASE_ICONS.length;
const START_INDEX = COUNT * 2;
const ITEM_WIDTH = 84;
const INTERVAL_MS = 2200;

export default function PartnerCarousel() {
  const [activeIdx, setActiveIdx] = useState(START_INDEX);
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {

      setActiveIdx((prev) => prev - 1);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (activeIdx <= COUNT) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setActiveIdx((prev) => prev + COUNT);
      }, 950);
      return () => clearTimeout(timeout);
    }
  }, [activeIdx]);

  useEffect(() => {
    if (!isTransitioning) {
      const frame = requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [isTransitioning]);

  return (
    <div className="relative flex h-32 w-full max-w-[900px] items-center justify-center overflow-hidden py-4 sm:h-36">

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="h-16 w-16 rounded-full bg-[#052233] border border-teal-500/40 ring-4 ring-teal-500/10 shadow-[0_0_35px_rgba(5,34,51,0.95),0_0_20px_rgba(20,184,166,0.35)] transition-all sm:h-20 sm:w-20" />
      </div>

      <div className="absolute left-1/2 top-1/2 z-10 -translate-y-1/2 flex items-center">
        <div
          className="flex items-center"
          style={{
            transform: `translateX(-${activeIdx * ITEM_WIDTH + ITEM_WIDTH / 2}px)`,
            transition: isTransitioning ? "transform 900ms cubic-bezier(0.25, 1, 0.5, 1)" : "none",
          }}
        >
          {ICONS.map((Icon, idx) => {
            const dist = Math.abs(idx - activeIdx);
            let scaleClass = "scale-[0.55] opacity-20";
            if (dist === 0) scaleClass = "scale-[1.25] opacity-100 z-20 drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]";
            else if (dist === 1) scaleClass = "scale-[0.95] opacity-75 z-10";
            else if (dist === 2) scaleClass = "scale-[0.80] opacity-50";
            else if (dist === 3) scaleClass = "scale-[0.65] opacity-30";

            return (
              <div
                key={idx}
                style={{ width: `${ITEM_WIDTH}px` }}
                className="flex shrink-0 items-center justify-center"
              >
                <div className={`transition-all duration-700 ease-in-out ${scaleClass}`}>
                  <Icon className="h-10 w-10 sm:h-12 sm:w-12" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
