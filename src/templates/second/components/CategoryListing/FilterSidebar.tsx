import Link from "next/link";
import { clearAllFiltersHref } from "@/templates/second/lib/categoryFilters";
import type { CategoryListingFilters, FilterGroup } from "@/templates/second/types/categoryListing";
import FilterAccordionGroup from "./FilterAccordionGroup";

interface FilterSidebarProps {
  groups: FilterGroup[];
  filters: CategoryListingFilters;
  basePath: string;
}

export default function FilterSidebar({ groups, filters, basePath }: FilterSidebarProps) {
  return (
    <aside className="w-full shrink-0 lg:w-[285px]" aria-label="Filters">
      <div className="overflow-hidden rounded-xl border border-border/40 bg-surface">
        <div className="flex items-center justify-between bg-brand-strong px-4 py-3">
          <p className="text-lg font-semibold text-white">Filters</p>
          <Link
            href={clearAllFiltersHref(basePath, filters)}
            scroll={false}
            className="text-xs font-semibold text-white underline hover:opacity-80"
          >
            Clear all
          </Link>
        </div>
        <div>
          {groups.map((group) => (
            <FilterAccordionGroup key={group.id} group={group} filters={filters} basePath={basePath} />
          ))}
        </div>
      </div>
    </aside>
  );
}
