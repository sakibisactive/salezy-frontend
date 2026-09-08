import Link from "next/link";
import { withPageHref } from "@/templates/second/lib/categoryFilters";
import type { CategoryListingFilters } from "@/templates/second/types/categoryListing";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

export default function Pagination({
  currentPage,
  totalPages,
  filters,
  basePath,
}: {
  currentPage: number;
  totalPages: number;
  filters: CategoryListingFilters;
  basePath: string;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 pt-6">
      {currentPage > 1 && (
        <Link
          href={withPageHref(basePath, filters, currentPage - 1)}
          scroll={false}
          className="flex h-8 w-8 items-center justify-center rounded border border-border/40 text-ink hover:bg-surface-muted"
        >
          <ChevronLeftIcon />
        </Link>
      )}

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={withPageHref(basePath, filters, page)}
          scroll={false}
          className={`flex h-8 min-w-8 items-center justify-center rounded px-3 text-sm font-semibold ${
            page === currentPage ? "bg-brand text-white" : "bg-surface-pale text-ink hover:bg-surface-muted"
          }`}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link
          href={withPageHref(basePath, filters, currentPage + 1)}
          scroll={false}
          className="flex h-8 w-8 items-center justify-center rounded border border-border/40 text-ink hover:bg-surface-muted"
        >
          <ChevronRightIcon />
        </Link>
      )}
    </nav>
  );
}
