import React from "react";

export interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  currency?: string;
  discountPercentage?: number;
  showDiscountBadge?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "danger" | "brand" | "ink";
  formatDecimals?: boolean;
  className?: string;
}

function DiscountBadgeIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2L14.39 4.39L17.76 4.04L18.89 7.22L21.95 8.65L21.41 12L21.95 15.35L18.89 16.78L17.76 19.96L14.39 19.61L12 22L9.61 19.61L6.24 19.96L5.11 16.78L2.05 15.35L2.59 12L2.05 8.65L5.11 7.22L6.24 4.04L9.61 4.39L12 2Z"
        fill="#FF6900"
      />
      <path
        d="M9 15L15 9"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="1.3" fill="#FFFFFF" />
      <circle cx="14" cy="14" r="1.3" fill="#FFFFFF" />
    </svg>
  );
}

export default function PriceDisplay({
  price,
  originalPrice,
  currency = "$",
  discountPercentage,
  showDiscountBadge = false,
  size = "sm",
  variant = "default",
  formatDecimals = false,
  className = "",
}: PriceDisplayProps) {
  const formatAmount = (val: number) => {
    if (formatDecimals) {
      return `${currency} ${val.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    }
    return `${currency}${val.toLocaleString("en-US")}`;
  };

  const hasDiscount = originalPrice !== undefined && originalPrice > price;
  const calculatedDiscount =
    discountPercentage !== undefined
      ? discountPercentage
      : hasDiscount && originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  // Resolve color variants
  const getPriceColor = () => {
    if (variant === "danger") return "text-danger";
    if (variant === "brand") return "text-brand";
    if (variant === "ink") return "text-ink";
    // default based on size:
    if (size === "sm") return "text-danger";
    if (size === "md") return "text-brand";
    return "text-ink";
  };

  // Typography based on size preset
  const priceColor = getPriceColor();

  if (size === "xl") {
    return (
      <div className={`flex w-full items-center justify-between ${className}`.trim()}>
        <div className="flex items-baseline gap-3">
          <span className={`text-3xl font-bold sm:text-4xl ${priceColor}`}>
            {formatAmount(price)}
          </span>
          {hasDiscount && (
            <span className="text-xl font-medium text-body line-through sm:text-2xl">
              {formatAmount(originalPrice!)}
            </span>
          )}
        </div>

        {showDiscountBadge && calculatedDiscount > 0 && (
          <div className="flex items-center gap-1.5">
            <DiscountBadgeIcon className="h-7 w-7" />
            <span className="text-xl font-bold text-brand-strong sm:text-2xl">
              -{calculatedDiscount}%
            </span>
          </div>
        )}
      </div>
    );
  }

  if (size === "md") {
    return (
      <div className={`flex items-baseline gap-2 ${className}`.trim()}>
        <span className={`text-xl font-bold ${priceColor}`}>
          {formatAmount(price)}
        </span>
        {hasDiscount && (
          <span className="text-xs text-body line-through">
            {formatAmount(originalPrice!)}
          </span>
        )}
      </div>
    );
  }

  if (size === "lg") {
    return (
      <div className={`flex items-baseline gap-2.5 ${className}`.trim()}>
        {hasDiscount && (
          <span className="text-xs text-muted line-through">
            {formatAmount(originalPrice!)}
          </span>
        )}
        <span className={`text-base font-bold sm:text-lg ${priceColor}`}>
          {formatAmount(price)}
        </span>
      </div>
    );
  }

  // size === "sm" (default, e.g. ProductCard)
  return (
    <div className={`flex items-center gap-[11px] ${className}`.trim()}>
      <span className={`text-sm leading-[21px] font-semibold ${priceColor}`}>
        {formatAmount(price)}
      </span>
      {hasDiscount && (
        <span className="text-sm leading-[21px] font-medium text-body line-through">
          {formatAmount(originalPrice!)}
        </span>
      )}
    </div>
  );
}
