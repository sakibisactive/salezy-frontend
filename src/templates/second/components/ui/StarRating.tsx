import React, { useId } from "react";

export interface StarRatingProps {
  /** Any value, including fractions — 4.3 renders a 30%-filled fifth star. */
  rating: number;
  /** Number of stars to draw. Change it and the whole scale follows. */
  maxRating?: number;
  size?: "xs" | "sm" | "md" | "lg";
  reviewCount?: number;
  showCount?: boolean;
  countFormat?: "parens" | "reviews";
  className?: string;
  fillColor?: string;
  emptyColor?: string;
}

const SIZE_MAP = {
  xs: "h-3 w-3",
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
} as const;

const STAR_PATH =
  "M10 1L12.7 6.8L19 7.6L14.4 12L15.6 18.2L10 15.1L4.4 18.2L5.6 12L1 7.6L7.3 6.8L10 1Z";

/**
 * Rating stars.
 *
 * Every star is driven by `rating` and `maxRating` — nothing is hardcoded, so
 * a 4.3 from the backend shows a genuinely 30%-filled star rather than being
 * rounded away, and a scale other than 5 works without changes.
 */
export default function StarRating({
  rating,
  maxRating = 5,
  size = "sm",
  reviewCount,
  showCount = false,
  countFormat = "parens",
  className = "",
  fillColor = "var(--color-brand-light)",
  emptyColor = "var(--color-line-pale)",
}: StarRatingProps) {
  // `useId` keeps each instance's gradients unique; a shared id would make
  // every rating on the page adopt the first one's fill.
  const uid = useId().replace(/:/g, "_");

  const safeMax = Math.max(1, Math.round(maxRating));
  const value = Math.max(0, Math.min(Number.isFinite(rating) ? rating : 0, safeMax));
  const sizeClass = SIZE_MAP[size] ?? SIZE_MAP.sm;

  return (
    <div className={`flex items-center gap-1.5 text-xs text-subtle ${className}`.trim()}>
      <div
        className="flex items-center gap-0.5"
        role="img"
        aria-label={`Rated ${value} out of ${safeMax}`}
      >
        {Array.from({ length: safeMax }).map((_, index) => {
          // Portion of this star that should be filled, 0–1. Rounded to whole
          // percent so the gradient stop is not a long float in the markup.
          const portion = Math.round(Math.max(0, Math.min(1, value - index)) * 100) / 100;
          const gradientId = `star-${uid}-${index}`;

          if (portion === 1) {
            return (
              <svg
                key={index}
                className={`${sizeClass} shrink-0`}
                viewBox="0 0 20 20"
                fill={fillColor}
                aria-hidden="true"
              >
                <path d={STAR_PATH} />
              </svg>
            );
          }

          if (portion === 0) {
            return (
              <svg
                key={index}
                className={`${sizeClass} shrink-0`}
                viewBox="0 0 20 20"
                fill={emptyColor}
                aria-hidden="true"
              >
                <path d={STAR_PATH} />
              </svg>
            );
          }

          return (
            <svg
              key={index}
              className={`${sizeClass} shrink-0`}
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={gradientId}>
                  <stop offset={`${Math.round(portion * 100)}%`} stopColor={fillColor} />
                  <stop offset={`${Math.round(portion * 100)}%`} stopColor={emptyColor} />
                </linearGradient>
              </defs>
              <path d={STAR_PATH} fill={`url(#${gradientId})`} />
            </svg>
          );
        })}
      </div>

      {showCount && reviewCount !== undefined && (
        <span className="font-normal text-body">
          {countFormat === "reviews" ? `(${reviewCount} reviews)` : `(${reviewCount})`}
        </span>
      )}
    </div>
  );
}
