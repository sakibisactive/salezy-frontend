"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { AboutHeroData } from "@/templates/second/types/about";
import HighlightedHeading from "@/templates/second/components/ui/HighlightedHeading";

interface AboutHeroProps {
  data: AboutHeroData;
  className?: string;
}

export default function AboutHero({ data, className = "" }: AboutHeroProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeThumb, setActiveThumb] = useState<number | null>(null);

  const handleNextScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: 155, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      aria-label="About us"
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-14 ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row items-center lg:items-stretch gap-10 lg:gap-12 xl:gap-16">
        {/* Left Column: Big Hero Banner Graphic (Left side in Figma Frame 2147224168) */}
        <div className="relative w-full lg:w-[480px] xl:w-[560px] h-[380px] sm:h-[480px] lg:h-[628px] shrink-0 overflow-hidden rounded-2xl border border-border/40 shadow-md group">
          <Image
            src={data.mainImage}
            alt={data.mainImageAlt ?? ""}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Right Column: Narrative & 4 Visible Thumbnails strictly aligned flush with bottom */}
        <div className="flex flex-1 flex-col justify-between items-start lg:h-[628px] w-full min-w-0">
          {/* Top text block */}
          <div className="flex flex-col items-start gap-4 sm:gap-5 w-full">
            <HighlightedHeading
              as="h1"
              text={data.title}
              highlight={data.titleHighlight}
              className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[40px]"
            />

            <div className="flex flex-col gap-3.5 text-sm sm:text-base text-subtle leading-relaxed">
              {data.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* 4 Visible Thumbnails Gallery with Smooth Scroll Arrow Button (Strictly flush at bottom) */}
          {data.thumbnails && data.thumbnails.length > 0 && (
            <div className="relative flex w-full items-center gap-3 pt-4 pb-0 mt-auto">
              <div
                ref={scrollRef}
                className="flex flex-1 items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth py-0.5"
              >
                {data.thumbnails.map((thumb, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveThumb(idx)}
                    className={`relative aspect-[4/5] w-[105px] sm:w-[125px] md:w-[135px] lg:w-[125px] xl:w-[145px] shrink-0 overflow-hidden rounded-xl border transition-all duration-300 group cursor-pointer ${
                      activeThumb === idx
                        ? "border-2 border-brand shadow-md scale-[1.02]"
                        : "border-border/40 hover:border-brand/60"
                    }`}
                  >
                    <Image
                      src={thumb}
                      alt={data.thumbnailAlts?.[idx] ?? ""}
                      fill
                      sizes="180px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>

              {/* Next Navigation Arrow Button (Sitting right beside the thumbnail strip) */}
              <button
                type="button"
                onClick={handleNextScroll}
                aria-label="Next images"
                title="View more images"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand bg-brand-soft text-brand shadow-xs transition-all hover:bg-brand hover:text-white active:scale-90 cursor-pointer"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
