"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { AboutHeroData } from "@/templates/second/types/about";

interface AboutHeroProps {
  data: AboutHeroData;
  className?: string;
}

export default function AboutHero({ data, className = "" }: AboutHeroProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeThumb, setActiveThumb] = useState<number | null>(null);

  // Render title with highlighted brand word "Salezy" in orange
  const renderTitle = (rawTitle: string) => {
    if (rawTitle.toLowerCase().includes("salezy")) {
      const parts = rawTitle.split(/salezy/i);
      return (
        <>
          {parts[0]}
          <span className="text-[#FF6900]">Salezy</span>
          {parts[1]}
        </>
      );
    }
    return rawTitle;
  };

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
      aria-label="About Salezy Hero"
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-14 ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row items-center lg:items-stretch gap-10 lg:gap-12 xl:gap-16">
        {/* Left Column: Big Hero Banner Graphic (Left side in Figma Frame 2147224168) */}
        <div className="relative w-full lg:w-[480px] xl:w-[560px] h-[380px] sm:h-[480px] lg:h-[628px] shrink-0 overflow-hidden rounded-2xl border border-border/40 shadow-md group">
          <Image
            src={data.mainImage}
            alt="Salezy Headquarters & Team"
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
            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1E202C] leading-tight tracking-tight">
              {renderTitle(data.title)}
            </h1>

            <div className="flex flex-col gap-3.5 text-sm sm:text-base text-[#454A5F] leading-relaxed">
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
                        ? "border-2 border-[#FF6900] shadow-md scale-[1.02]"
                        : "border-border/40 hover:border-brand/60"
                    }`}
                  >
                    <Image
                      src={thumb}
                      alt={`Salezy Office ${idx + 1}`}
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
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FF6900] bg-[#FDF1E5] text-[#FF6900] shadow-xs transition-all hover:bg-[#FF6900] hover:text-white active:scale-90 cursor-pointer"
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
