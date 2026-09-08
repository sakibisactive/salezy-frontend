"use client";

import { useState } from "react";
import type { ProductSpecGroup } from "@/templates/second/types/productDetail";

interface ProductSpecificationsProps {
  specifications: ProductSpecGroup[];
}

export default function ProductSpecifications({ specifications }: ProductSpecificationsProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!specifications || specifications.length === 0) {
    return null;
  }

  const displayedGroups = isExpanded ? specifications : specifications.slice(0, 2);

  return (
    <div className="flex w-full flex-col gap-6 rounded-2xl border border-border/30 bg-surface p-6 sm:p-8 lg:p-10">
      <h3 className="text-xl font-bold text-ink sm:text-2xl">Specification</h3>

      <div className="flex flex-col gap-6">
        {displayedGroups.map((group) => (
          <div key={group.id} className="flex flex-col overflow-hidden rounded-xl border border-border/20">
            {/* Group Category Header Banner */}
            <div className="bg-brand-soft/70 px-4 py-2.5 sm:px-6">
              <h4 className="text-sm font-bold tracking-wide text-brand sm:text-base">
                {group.category}
              </h4>
            </div>

            {/* Spec Items Rows */}
            <div className="flex flex-col divide-y divide-border/20 bg-surface">
              {group.items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-start sm:gap-6 sm:px-6 sm:py-3.5"
                >
                  <span className="w-full shrink-0 text-xs font-semibold text-ink/70 sm:w-48 sm:text-sm">
                    {item.label}
                  </span>
                  <span className="flex-1 text-xs leading-relaxed text-body sm:text-sm">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {specifications.length > 2 && (
        <div className="mt-2 flex justify-center">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex h-11 items-center justify-center rounded-xl border border-brand/60 px-8 text-sm font-semibold text-brand transition-all hover:bg-brand-soft/40 active:scale-95"
          >
            {isExpanded ? "View Less" : "View More"}
          </button>
        </div>
      )}
    </div>
  );
}
