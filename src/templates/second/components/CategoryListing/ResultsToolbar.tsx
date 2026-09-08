import type { CategoryListingFilters, SortOption } from "@/templates/second/types/categoryListing";
import { GridViewIcon, ListViewIcon } from "./icons";
import SortDropdown from "./SortDropdown";

export default function ResultsToolbar({
  totalResults,
  currentPage,
  pageSize,
  sortOptions,
  activeSortId,
  filters,
  basePath,
  viewMode = "grid",
  onViewModeChange,
}: {
  totalResults: number;
  currentPage: number;
  pageSize: number;
  sortOptions: SortOption[];
  activeSortId: string;
  filters: CategoryListingFilters;
  basePath: string;
  viewMode?: "grid" | "list";
  onViewModeChange?: (mode: "grid" | "list") => void;
}) {
  const start = totalResults === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalResults);

  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-body">
        {totalResults === 0 ? "No results found." : `Showing ${start}-${end} of ${totalResults} results`}
      </p>

      <div className="flex items-center gap-4">
        <SortDropdown options={sortOptions} activeSortId={activeSortId} filters={filters} basePath={basePath} />
        <div className="flex items-center gap-1.5" role="group" aria-label="View format">
          <button
            type="button"
            onClick={() => onViewModeChange?.("list")}
            aria-pressed={viewMode === "list"}
            aria-label="List view"
            className={`flex h-9 w-9 items-center justify-center rounded border transition-colors ${
              viewMode === "list"
                ? "bg-brand border-brand text-white shadow-xs"
                : "border-border/40 bg-surface-page text-ink hover:bg-surface-muted"
            }`}
          >
            <ListViewIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange?.("grid")}
            aria-pressed={viewMode === "grid"}
            aria-label="Grid view"
            className={`flex h-9 w-9 items-center justify-center rounded border transition-colors ${
              viewMode === "grid"
                ? "bg-brand border-brand text-white shadow-xs"
                : "border-border/40 bg-surface-page text-ink hover:bg-surface-muted"
            }`}
          >
            <GridViewIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
