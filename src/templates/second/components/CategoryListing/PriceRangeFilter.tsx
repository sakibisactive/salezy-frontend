"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { CategoryListingFilters } from "@/templates/second/types/categoryListing";
import { withPriceRangeHref } from "@/templates/second/lib/categoryFilters";

export interface PriceRangeFilterProps {
  basePath: string;
  filters: CategoryListingFilters;
  minBound: number;
  maxBound: number;
  step?: number;
}

export default function PriceRangeFilter({
  basePath,
  filters,
  minBound,
  maxBound,
  step = 1,
}: PriceRangeFilterProps) {
  const router = useRouter();
  const currentMin = filters.minPrice ?? minBound;
  const currentMax = filters.maxPrice ?? maxBound;

  const [from, setFrom] = useState(currentMin);
  const [to, setTo] = useState(currentMax);
  const [fromInput, setFromInput] = useState(String(currentMin));
  const [toInput, setToInput] = useState(String(currentMax));

  const [prevProps, setPrevProps] = useState({
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    minBound,
    maxBound,
  });

  if (
    prevProps.minPrice !== filters.minPrice ||
    prevProps.maxPrice !== filters.maxPrice ||
    prevProps.minBound !== minBound ||
    prevProps.maxBound !== maxBound
  ) {
    setPrevProps({
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      minBound,
      maxBound,
    });
    const nextMin = filters.minPrice ?? minBound;
    const nextMax = filters.maxPrice ?? maxBound;
    setFrom(nextMin);
    setTo(nextMax);
    setFromInput(String(nextMin));
    setToInput(String(nextMax));
  }

  const span = Math.max(1, maxBound - minBound);

  const commit = (nextFrom: number, nextTo: number) => {
    const clampedFrom = Math.max(minBound, Math.min(nextFrom, maxBound));
    const clampedTo = Math.max(minBound, Math.min(nextTo, maxBound));
    const validFrom = Math.min(clampedFrom, clampedTo);
    const validTo = Math.max(clampedFrom, clampedTo);
    setFrom(validFrom);
    setTo(validTo);
    setFromInput(String(validFrom));
    setToInput(String(validTo));
    router.push(withPriceRangeHref(basePath, filters, validFrom, validTo), { scroll: false });
  };

  const handleFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setFromInput(raw);
    if (raw === "") return;
    const num = Number(raw);
    if (!Number.isNaN(num)) {
      const clamped = Math.max(minBound, Math.min(num, to));
      setFrom(clamped);
    }
  };

  const handleFromBlur = () => {
    const num = Number(fromInput);
    let finalFrom = from;
    if (Number.isNaN(num) || fromInput.trim() === "" || num < minBound) {
      finalFrom = minBound;
    } else if (num > to) {
      finalFrom = to;
    } else {
      finalFrom = num;
    }
    setFrom(finalFrom);
    setFromInput(String(finalFrom));
    commit(finalFrom, to);
  };

  const handleToChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setToInput(raw);
    if (raw === "") return;
    const num = Number(raw);
    if (!Number.isNaN(num)) {
      const clamped = Math.min(maxBound, Math.max(num, from));
      setTo(clamped);
    }
  };

  const handleToBlur = () => {
    const num = Number(toInput);
    let finalTo = to;
    if (Number.isNaN(num) || toInput.trim() === "" || num > maxBound) {
      finalTo = maxBound;
    } else if (num < from) {
      finalTo = from;
    } else {
      finalTo = num;
    }
    setTo(finalTo);
    setToInput(String(finalTo));
    commit(from, finalTo);
  };

  const safeFrom = Math.max(minBound, Math.min(from, maxBound));
  const safeTo = Math.max(minBound, Math.min(to, maxBound));
  const leftPercent = Math.max(0, Math.min(100, ((safeFrom - minBound) / span) * 100));
  const rightPercent = Math.max(0, Math.min(100, ((maxBound - safeTo) / span) * 100));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <label className="flex min-w-0 flex-1 items-center justify-between rounded-lg border border-border/60 bg-surface px-2.5 py-1.5 text-xs text-body transition-colors focus-within:border-brand">
          <span className="shrink-0 text-[11px] font-medium text-placeholder">From</span>
          <div className="flex min-w-0 items-center justify-end pl-1 text-xs sm:text-sm font-semibold text-ink">
            <span className="shrink-0 text-placeholder mr-0.5">$</span>
            <input
              type="number"
              aria-label="Minimum price"
              min={minBound}
              max={maxBound}
              step={step}
              value={fromInput}
              onChange={handleFromChange}
              onBlur={handleFromBlur}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleFromBlur();
              }}
              className="min-w-0 w-full max-w-[54px] bg-transparent text-right text-xs sm:text-sm font-semibold text-ink focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
        </label>

        <span className="shrink-0 text-xs text-border/80">-</span>

        <label className="flex min-w-0 flex-1 items-center justify-between rounded-lg border border-border/60 bg-surface px-2.5 py-1.5 text-xs text-body transition-colors focus-within:border-brand">
          <span className="shrink-0 text-[11px] font-medium text-placeholder">To</span>
          <div className="flex min-w-0 items-center justify-end pl-1 text-xs sm:text-sm font-semibold text-ink">
            <span className="shrink-0 text-placeholder mr-0.5">$</span>
            <input
              type="number"
              aria-label="Maximum price"
              min={minBound}
              max={maxBound}
              step={step}
              value={toInput}
              onChange={handleToChange}
              onBlur={handleToBlur}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleToBlur();
              }}
              className="min-w-0 w-full max-w-[54px] bg-transparent text-right text-xs sm:text-sm font-semibold text-ink focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
        </label>
      </div>

      <div className="relative flex h-6 items-center">
        <div className="absolute h-1.5 w-full rounded-full bg-line-pale" />

        <div
          className="absolute h-1.5 rounded-full bg-black z-0"
          style={{
            left: `${leftPercent}%`,
            right: `${rightPercent}%`,
          }}
        />

        <input
          type="range"
          min={minBound}
          max={maxBound}
          step={step}
          value={safeFrom}
          onChange={(e) => {
            const next = Math.min(Number(e.target.value), safeTo);
            setFrom(next);
            setFromInput(String(next));
          }}
          onPointerUp={() => commit(safeFrom, safeTo)}
          className="custom-range-slider pointer-events-none absolute inset-x-0 w-full z-10"
        />

        <input
          type="range"
          min={minBound}
          max={maxBound}
          step={step}
          value={safeTo}
          onChange={(e) => {
            const next = Math.max(Number(e.target.value), safeFrom);
            setTo(next);
            setToInput(String(next));
          }}
          onPointerUp={() => commit(safeFrom, safeTo)}
          className="custom-range-slider pointer-events-none absolute inset-x-0 w-full z-20"
        />
      </div>

      <style jsx>{`
        .custom-range-slider {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
        }
        .custom-range-slider::-webkit-slider-runnable-track {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          height: 6px;
        }
        .custom-range-slider::-moz-range-track {
          appearance: none;
          background: transparent;
          height: 6px;
        }
        .custom-range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          pointer-events: auto;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: #000000 !important;
          border: 2px solid #000000 !important;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
          cursor: pointer;
          margin-top: -5px;
        }
        .custom-range-slider::-moz-range-thumb {
          appearance: none;
          pointer-events: auto;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: #000000 !important;
          border: none !important;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
