"use client";

import { useRouter } from "next/navigation";
import type { CategoryListingFilters, SortOption } from "@/templates/second/types/categoryListing";
import { withSortHref } from "@/templates/second/lib/categoryFilters";
import { CaretDownIcon } from "./icons";

export default function SortDropdown({
  options,
  activeSortId,
  filters,
  basePath,
}: {
  options: SortOption[];
  activeSortId: string;
  filters: CategoryListingFilters;
  basePath: string;
}) {
  const router = useRouter();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort-by" className="text-sm font-semibold text-ink">
        Sort By:
      </label>
      <div className="relative flex items-center rounded-lg border border-border/40 bg-surface px-3 py-2">
        <select
          id="sort-by"
          value={activeSortId}
          onChange={(e) => router.push(withSortHref(basePath, filters, e.target.value), { scroll: false })}
          className="appearance-none bg-transparent pr-6 text-sm text-ink focus:outline-none"
        >
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
        <CaretDownIcon className="pointer-events-none absolute right-3 h-4 w-4 text-ink" />
      </div>
    </div>
  );
}
