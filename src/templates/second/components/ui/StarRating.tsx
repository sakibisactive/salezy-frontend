import React, { useId } from "react";

export interface StarRatingProps {
  rating: number;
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
