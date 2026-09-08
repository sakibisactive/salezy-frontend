"use client";

import { useState } from "react";
import type { ProductDescriptionSection } from "@/templates/second/types/productDetail";

interface ProductDescriptionProps {
  sections: ProductDescriptionSection[];
}

export default function ProductDescription({ sections }: ProductDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!sections || sections.length === 0) {
    return null;
  }

  const displayedSections = isExpanded ? sections : sections.slice(0, 2);

  return (
    <div className="flex w-full flex-col gap-6 rounded-2xl border border-border/30 bg-surface p-6 sm:p-8 lg:p-10">
      <h3 className="text-xl font-bold text-ink sm:text-2xl">Description</h3>

      <div className="flex flex-col gap-6">
        {displayedSections.map((sec) => (
          <div key={sec.id} className="flex flex-col gap-2">
            <h4 className="text-base font-bold text-ink sm:text-lg">{sec.title}</h4>
            <p className="text-xs leading-relaxed text-body sm:text-sm">{sec.content}</p>
          </div>
        ))}
      </div>

      {sections.length > 2 && (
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
