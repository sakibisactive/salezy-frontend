"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { CategoryListingFilters } from "@/templates/second/types/categoryListing";
import { withPriceRangeHref } from "@/templates/second/lib/categoryFilters";

interface PriceRangeFilterProps {
  basePath: string;
  filters: CategoryListingFilters;
  minBound: number;
  maxBound: number;
}

export default function PriceRangeFilter({ basePath, filters, minBound, maxBound }: PriceRangeFilterProps) {
  const router = useRouter();
  const [from, setFrom] = useState(filters.minPrice ?? minBound);
  const [to, setTo] = useState(filters.maxPrice ?? maxBound);

  const span = Math.max(1, maxBound - minBound);

  const commit = (nextFrom: number, nextTo: number) => {
    router.push(withPriceRangeHref(basePath, filters, nextFrom, nextTo), { scroll: false });
  };

  return (
    <div className="flex flex-col gap-4">

      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-1 items-center justify-between rounded-lg border border-border/60 bg-surface px-3 py-1.5 text-xs text-body">
          <span>From</span>
          <strong className="text-sm font-semibold text-ink">${from}</strong>
        </div>
        <span className="text-border/80">-</span>
        <div className="flex flex-1 items-center justify-between rounded-lg border border-border/60 bg-surface px-3 py-1.5 text-xs text-body">
          <span>To</span>
          <strong className="text-sm font-semibold text-ink">${to}</strong>
        </div>
      </div>

      <div className="relative flex h-6 items-center">

        <div className="absolute h-1.5 w-full rounded-full bg-[#E5E7EB]" />

        <div
          className="absolute h-1.5 rounded-full bg-black z-0"
          style={{
            left: `${((from - minBound) / span) * 100}%`,
            right: `${100 - ((to - minBound) / span) * 100}%`,
          }}
        />

        <input
          type="range"
          min={minBound}
          max={maxBound}
          value={from}
          onChange={(e) => setFrom(Math.min(Number(e.target.value), to))}
          onPointerUp={() => commit(from, to)}
          className="custom-range-slider pointer-events-none absolute inset-x-0 w-full z-10"
        />

        <input
          type="range"
          min={minBound}
          max={maxBound}
          value={to}
          onChange={(e) => setTo(Math.max(Number(e.target.value), from))}
          onPointerUp={() => commit(from, to)}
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
