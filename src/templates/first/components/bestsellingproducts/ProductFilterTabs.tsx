"use client";

import type { ProductFilter, ProductFilterId } from '@/templates/first/types';

export interface ProductFilterTabsProps {
  filters: ProductFilter[];
  activeId: ProductFilterId;
  onChange: (id: ProductFilterId) => void;
}

export function ProductFilterTabs({
  filters,
  activeId,
  onChange,
}: ProductFilterTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter best selling products"
      className="flex min-w-0 shrink items-center gap-6 overflow-x-auto text-lg whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {filters.map((filter) => {
        const isActive = filter.id === activeId;

        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter.id)}
            className={`shrink-0 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              isActive
                ? "font-semibold text-brand-bright"
                : "text-ink-70 hover:text-brand-bright"
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
