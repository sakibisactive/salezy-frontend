"use client";

import { useState } from "react";
import Link from "next/link";
import type { ArrayFilterKey } from "@/templates/second/lib/categoryFilters";
import { toggleArrayFilterHref } from "@/templates/second/lib/categoryFilters";
import type { CategoryListingFilters, FilterGroup } from "@/templates/second/types/categoryListing";
import { CheckIcon, ChevronUpIcon, SearchIcon } from "./icons";
import PriceRangeFilter from "./PriceRangeFilter";

export default function FilterAccordionGroup({
  group,
  filters,
  basePath,
}: {
  group: FilterGroup;
  filters: CategoryListingFilters;
  basePath: string;
}) {
  const groupId = group.id as ArrayFilterKey;
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOptions = (group.options ?? []).filter((opt) =>
    opt.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <details open={!group.collapsedByDefault} className="group border-b border-border/40 last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-base font-semibold text-ink transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
        {group.label}
        <ChevronUpIcon className="h-4 w-4 rotate-180 transition-transform duration-200 group-open:rotate-0 text-ink-soft" />
      </summary>

      <div className="px-4 pb-4">
        {group.kind === "range" && group.minPrice !== undefined && group.maxPrice !== undefined && (
          <PriceRangeFilter
            basePath={basePath}
            filters={filters}
            minBound={group.minPrice}
            maxBound={group.maxPrice}
          />
        )}

        {group.kind === "search-checkbox" && (
          <div className="relative mb-3 flex items-center rounded-lg bg-surface-tint px-3 py-2 border border-transparent focus-within:border-brand/40">
            <SearchIcon className="h-4 w-4 text-placeholder shrink-0" />
            <input
              type="text"
              placeholder={`Search ${group.label.toLowerCase()}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent pl-2 text-xs text-ink placeholder:text-placeholder focus:outline-none"
            />
          </div>
        )}

        {(group.kind === "checkbox" || group.kind === "search-checkbox") && (
          <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto [scrollbar-width:thin] pr-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => {
                const selectedList = Array.isArray(filters[groupId]) ? (filters[groupId] as string[]) : [];
                const isSelected = selectedList.includes(option.id);
                const href = toggleArrayFilterHref(basePath, filters, groupId, option.id);
                return (
                  <Link
                    key={option.id}
                    href={href}
                    scroll={false}
                    className="flex items-center gap-2.5 py-1 text-sm font-medium text-ink transition-colors hover:text-brand"
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${
                        isSelected ? "bg-brand border-brand" : "border-border/60 bg-surface"
                      }`}
                    >
                      {isSelected && <CheckIcon className="h-3 w-3 text-white" />}
                    </span>
                    <span className="truncate">{option.label}</span>
                    {option.count !== undefined && (
                      <span className="ml-auto shrink-0 rounded border border-line-pale bg-surface-tint px-2 py-0.5 text-[11px] font-medium text-placeholder">
                        {option.count}
                      </span>
                    )}
                  </Link>
                );
              })
            ) : (
              <p className="py-2 text-xs text-body">No matching options</p>
            )}
          </div>
        )}
      </div>
    </details>
  );
}
