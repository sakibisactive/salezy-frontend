"use client";

import React from "react";

export interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  onMinReached?: () => void;
  variant?: "vertical" | "horizontal";
  padZero?: boolean;
  disabled?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  step = 1,
  onMinReached,
  variant = "vertical",
  padZero,
  disabled = false,
  className = "",
}: QuantitySelectorProps) {
  // Default padZero to true for vertical stepper, false for horizontal
  const shouldPadZero = padZero !== undefined ? padZero : variant === "vertical";

  const displayValue = shouldPadZero && value < 10 ? `0${value}` : `${value}`;

  const handleIncrement = () => {
    if (disabled) return;
    if (value + step <= max) {
      onChange(value + step);
    }
  };

  const handleDecrement = () => {
    if (disabled) return;
    if (value - step >= min) {
      onChange(value - step);
    } else if (onMinReached) {
      onMinReached();
    }
  };

  if (variant === "horizontal") {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <button
          type="button"
          onClick={handleDecrement}
          disabled={disabled || (!onMinReached && value <= min)}
          aria-label="Decrease quantity"
          className="flex h-8 w-8 items-center justify-center rounded border border-border/50 text-ink transition-all hover:bg-surface-muted hover:border-brand active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
            <path d="M11 8H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <div
          className="flex h-10 w-11 sm:h-11 sm:w-12 items-center justify-center rounded border border-border bg-white text-base font-semibold text-ink shadow-xs"
          aria-live="polite"
          aria-label={`Quantity: ${displayValue}`}
        >
          {displayValue}
        </div>

        <button
          type="button"
          onClick={handleIncrement}
          disabled={disabled || value >= max}
          aria-label="Increase quantity"
          className="flex h-8 w-8 items-center justify-center rounded border border-border/50 text-ink transition-all hover:bg-surface-muted hover:border-brand active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
            <path d="M8 5V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M11 8H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    );
  }

  // variant === "vertical" (default, as in ProductInfo)
  return (
    <div
      className={`flex h-13 w-32 shrink-0 items-center justify-between rounded-xl border border-border/40 bg-surface px-4 ${className}`}
    >
      <span className="text-xl font-bold text-ink sm:text-2xl" aria-live="polite">
        {displayValue}
      </span>
      <div className="flex flex-col gap-1 text-xs">
        <button
          type="button"
          onClick={handleIncrement}
          disabled={disabled || value >= max}
          aria-label="Increase quantity"
          className="text-body transition-colors hover:text-brand disabled:opacity-40 disabled:hover:text-body"
        >
          ▲
        </button>
        <button
          type="button"
          onClick={handleDecrement}
          disabled={disabled || (!onMinReached && value <= min)}
          aria-label="Decrease quantity"
          className="text-body transition-colors hover:text-brand disabled:opacity-40 disabled:hover:text-body"
        >
          ▼
        </button>
      </div>
    </div>
  );
}
