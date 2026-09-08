"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export interface PromoBannerSlide {
  id?: string;
  title?: string;
  imageSrc: string;
  imageAlt?: string;
  ctaHref?: string;
  headingLine1?: string;
  headingLine2?: string;
  ctaLabel?: string;
}

export interface PromoBannerSliderProps {
  slides: PromoBannerSlide[];
  autoSlideInterval?: number; // ms, default 5000
  aspectRatioClass?: string; // default "aspect-[941/375]"
  className?: string;
  pauseOnHover?: boolean; // default true
  showIndicators?: boolean; // default true
}

export default function PromoBannerSlider({
  slides,
  autoSlideInterval = 5000,
  aspectRatioClass = "aspect-[941/375]",
  className = "",
  pauseOnHover = true,
  showIndicators = true,
}: PromoBannerSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const totalSlides = slides?.length || 0;

  const nextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Auto-slide effect
  useEffect(() => {
    if (totalSlides <= 1) return;
    if (pauseOnHover && isHovered) return;

    const timer = setInterval(() => {
      nextSlide();
    }, autoSlideInterval);

    return () => clearInterval(timer);
  }, [totalSlides, autoSlideInterval, isHovered, pauseOnHover, nextSlide]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      prevSlide();
    } else if (e.key === "ArrowRight") {
      nextSlide();
    }
  };

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (!slides || totalSlides === 0) {
    return null;
  }

  const currentSlide = slides[currentIndex];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={currentSlide.title || "Promotional Banner Slider"}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => pauseOnHover && setIsHovered(true)}
      onMouseLeave={() => pauseOnHover && setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`group relative block w-full shrink-0 overflow-hidden rounded-xl border border-border/40 bg-[#0A0A0A] shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-shadow duration-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:flex-1 ${aspectRatioClass} ${className}`.trim()}
    >
      {/* Gliding Slides Track */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id || idx}
              className={`relative h-full w-full flex-shrink-0 overflow-hidden ${isActive ? "z-10" : "z-0"}`}
              aria-hidden={!isActive}
            >
              <Link
                href={slide.ctaHref || "#"}
                aria-label={slide.imageAlt || slide.title || "Promotion link"}
                className="relative block h-full w-full overflow-hidden"
                tabIndex={isActive ? 0 : -1}
              >
                {/* Banner Image with subtle hover zoom scoped to active slide */}
                <Image
                  src={slide.imageSrc}
                  alt={slide.imageAlt || slide.title || `Promotional banner ${idx + 1}`}
                  fill
                  priority={idx === 0}
                  quality={95}
                  sizes="(max-width: 1023px) 100vw, 941px"
                  className={`h-full w-full object-fill transition-transform duration-500 ease-out ${
                    isActive ? "group-hover:scale-[1.04]" : ""
                  }`.trim()}
                />

              {/* Optional Text Overlay (e.g. Voucher & CTA Pill Button) */}
              {(slide.headingLine1 || slide.ctaLabel) && (
                <div className="absolute left-6 bottom-6 sm:left-8 sm:bottom-8 md:left-10 md:bottom-10 z-10 flex flex-col items-start gap-2.5 sm:gap-3.5 md:gap-4 pointer-events-none">
                  {slide.headingLine1 && (
                    <div className="text-white font-bold text-xl sm:text-2xl md:text-3xl lg:text-[32px] leading-[1.15] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                      {slide.headingLine1}
                      {slide.headingLine2 && (
                        <>
                          <br />
                          {slide.headingLine2}
                        </>
                      )}
                    </div>
                  )}

                  {slide.ctaLabel && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-black/30 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-white backdrop-blur-sm transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      <span>{slide.ctaLabel}</span>
                      <svg
                        className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  )}
                </div>
              )}
            </Link>
          </div>
        );
      })}
    </div>

      {/* Dynamic Small Circles Navigation in Bottom-Right Corner */}
      {showIndicators && totalSlides > 1 && (
        <div
          role="tablist"
          aria-label="Banner slide indicators"
          className="absolute right-6 bottom-6 sm:right-8 sm:bottom-8 md:right-10 md:bottom-10 z-20 flex items-center gap-2 sm:gap-2.5"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={slide.id || idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1} of ${totalSlides}: ${slide.title || `Slide ${idx + 1}`}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                className={`rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 focus-visible:ring-offset-black ${
                  isActive
                    ? "h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 border-2 border-brand bg-[#ffb366] scale-110 shadow-[0_0_8px_rgba(255,105,0,0.5)]"
                    : "h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 bg-white opacity-85 hover:opacity-100 hover:scale-110 hover:bg-white"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
