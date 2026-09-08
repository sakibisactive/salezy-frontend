import Link from "next/link";
import { removeAppliedFilterHref } from "@/templates/second/lib/categoryFilters";
import type { AppliedFilter, CategoryListingFilters } from "@/templates/second/types/categoryListing";
import { CloseIcon } from "./icons";

export default function AppliedFiltersBar({
  filters,
  currentFilters,
  basePath,
}: {
  filters: AppliedFilter[];
  currentFilters: CategoryListingFilters;
  basePath: string;
}) {
  if (!filters.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-ink">Applied Filters:</span>
      {filters.map((filter) => (
        <Link
          key={filter.id}
          href={removeAppliedFilterHref(basePath, currentFilters, filter.id)}
          scroll={false}
          className="flex items-center gap-2 rounded-full border border-border/40 bg-surface px-3 py-1 text-xs text-ink hover:border-danger hover:text-danger"
        >
          <span>{filter.label}</span>
          <CloseIcon className="h-3.5 w-3.5" />
        </Link>
      ))}
    </div>
  );
}
