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
};

export default function StarRating({
  rating,
  maxRating = 5,
  size = "sm",
  reviewCount,
  showCount = false,
  countFormat = "parens",
  className = "",
  fillColor = "#FFAD33",
  emptyColor = "#D9D9D9",
}: StarRatingProps) {
  const uniqueId = useId().replace(/:/g, "_");
  const halfGradId = `star-half-grad-${uniqueId}`;

  const validRating = Math.max(0, Math.min(rating, maxRating));
  const fullStars = Math.floor(validRating);
  const hasHalfStar = validRating % 1 >= 0.5;
  const emptyStars = Math.max(0, maxRating - fullStars - (hasHalfStar ? 1 : 0));

  const sizeClass = SIZE_MAP[size] || SIZE_MAP.sm;

  return (
    <div className={`flex items-center gap-1.5 text-xs text-subtle ${className}`.trim()}>
      <div
        className="flex items-center gap-0.5"
        role="img"
        aria-label={`Rated ${validRating} out of ${maxRating}`}
      >
        {/* Full Stars */}
        {Array.from({ length: fullStars }).map((_, i) => (
          <svg
            key={`full-${i}`}
            className={`${sizeClass} shrink-0`}
            viewBox="0 0 20 20"
            fill={fillColor}
            aria-hidden="true"
          >
            <path d="M10 1L12.7 6.8L19 7.6L14.4 12L15.6 18.2L10 15.1L4.4 18.2L5.6 12L1 7.6L7.3 6.8L10 1Z" />
          </svg>
        ))}

        {/* Half Star */}
        {hasHalfStar && (
          <svg
            className={`${sizeClass} shrink-0`}
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={halfGradId}>
                <stop offset="50%" stopColor={fillColor} />
                <stop offset="50%" stopColor={emptyColor} />
              </linearGradient>
            </defs>
            <path
              d="M10 1L12.7 6.8L19 7.6L14.4 12L15.6 18.2L10 15.1L4.4 18.2L5.6 12L1 7.6L7.3 6.8L10 1Z"
              fill={`url(#${halfGradId})`}
            />
          </svg>
        )}

        {/* Empty Stars */}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <svg
            key={`empty-${i}`}
            className={`${sizeClass} shrink-0`}
            viewBox="0 0 20 20"
            fill={emptyColor}
            aria-hidden="true"
          >
            <path d="M10 1L12.7 6.8L19 7.6L14.4 12L15.6 18.2L10 15.1L4.4 18.2L5.6 12L1 7.6L7.3 6.8L10 1Z" />
          </svg>
        ))}
      </div>

      {showCount && reviewCount !== undefined && (
        <span className="font-normal text-body">
          {countFormat === "reviews" ? `(${reviewCount} reviews)` : `(${reviewCount})`}
        </span>
      )}
    </div>
  );
}
