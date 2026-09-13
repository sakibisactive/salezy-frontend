"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CategoryChip } from "@/templates/second/types/categoryListing";

const CATEGORY_ICONS: Record<string, string> = {
  computers: "/second/icons/category-listing/cat-computers.svg",
  accessories: "/second/icons/category-listing/cat-accessories.svg",
  "smart-watches": "/second/icons/category-listing/cat-smart-watches.svg",
  cameras: "/second/icons/category-listing/cat-cameras.svg",
  headphones: "/second/icons/category-listing/cat-headphones.svg",
  phones: "/second/icons/category-listing/cat-phones.svg",
  gaming: "/second/icons/category-listing/cat-gaming.svg",
  tablets: "/second/icons/category-listing/cat-phones.svg",
  monitors: "/second/icons/category-listing/cat-computers.svg",
  audio: "/second/icons/category-listing/cat-headphones.svg",
};

export interface CategoryChipStripProps {
  chips: CategoryChip[];
  activeChipId?: string;
  className?: string;
}

export default function CategoryChipStrip({
  chips,
  activeChipId,
  className = "",
}: CategoryChipStripProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const offset = direction === "left" ? -240 : 240;
    scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section
      className={`w-full border-b border-border/20 bg-surface px-4 py-4 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] ${className}`}
      aria-label="Category Navigation"
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4">
        {/* Left Scroll Button */}
        <button
          type="button"
          onClick={() => handleScroll("left")}
          aria-label="Previous categories"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-pale text-ink transition-colors hover:bg-brand-soft hover:text-brand cursor-pointer focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Categories Carousel */}
        <div
          ref={scrollRef}
          className="flex flex-1 items-center justify-between gap-2 overflow-x-auto py-1 sm:gap-4 lg:justify-center lg:gap-6 scrollbar-none no-scrollbar"
        >
          {chips.map((chip, idx) => {
            const isActive = chip.id === activeChipId;
            const iconPath = CATEGORY_ICONS[chip.slug] ?? CATEGORY_ICONS[chip.id];

            return (
              <div
                key={chip.id}
                className="flex shrink-0 items-center gap-2 sm:gap-4 lg:gap-6"
              >
                <Link
                  href={`/category/${chip.slug}`}
                  className={`flex min-w-[85px] flex-col items-center justify-center gap-2 rounded-xl px-3 py-2 text-center transition-all sm:min-w-[95px] sm:px-4 sm:py-2.5 ${
                    isActive
                      ? "bg-white text-brand shadow-[0_4px_16px_rgba(0,0,0,0.08)] ring-1 ring-brand/30"
                      : "text-ink hover:text-brand hover:bg-surface-soft"
                  }`}
                >
                  {iconPath && (
                    <div className="relative h-[34px] w-[38px] shrink-0">
                      <Image
                        src={iconPath}
                        alt=""
                        fill
                        sizes="38px"
                        className="object-contain"
                      />
                    </div>
                  )}
                  <span
                    className={`text-xs font-semibold whitespace-nowrap ${
                      isActive ? "text-brand" : "text-ink"
                    }`}
                  >
                    {chip.label}
                  </span>
                </Link>

                {idx < chips.length - 1 && (
                  <div
                    className="h-10 w-[1px] shrink-0 bg-border/40"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Right Scroll Button */}
        <button
          type="button"
          onClick={() => handleScroll("right")}
          aria-label="Next categories"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-pale text-ink transition-colors hover:bg-brand-soft hover:text-brand cursor-pointer focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
