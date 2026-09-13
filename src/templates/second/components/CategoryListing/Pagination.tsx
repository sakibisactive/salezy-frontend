import Link from "next/link";
import { withPageHref } from "@/templates/second/lib/categoryFilters";
import type { CategoryListingFilters } from "@/templates/second/types/categoryListing";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

type PaginationItem =
  | { type: "page"; value: number }
  | { type: "ellipsis"; key: string };

function getPaginationItems(currentPage: number, totalPages: number): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => ({
      type: "page",
      value: i + 1,
    }));
  }

  const firstThree: PaginationItem[] = [1, 2, 3].map((p) => ({
    type: "page",
    value: p,
  }));
  const lastThree: PaginationItem[] = [totalPages - 2, totalPages - 1, totalPages].map((p) => ({
    type: "page",
    value: p,
  }));

  if (currentPage <= 3 || currentPage >= totalPages - 2) {
    return [
      ...firstThree,
      { type: "ellipsis", key: "ellipsis-mid" },
      ...lastThree,
    ];
  }

  if (currentPage === 4) {
    return [
      ...firstThree,
      { type: "page", value: 4 },
      { type: "ellipsis", key: "ellipsis-after" },
      ...lastThree,
    ];
  }

  if (currentPage === totalPages - 3) {
    return [
      ...firstThree,
      { type: "ellipsis", key: "ellipsis-before" },
      { type: "page", value: totalPages - 3 },
      ...lastThree,
    ];
  }

  return [
    ...firstThree,
    { type: "ellipsis", key: "ellipsis-before" },
    { type: "page", value: currentPage },
    { type: "ellipsis", key: "ellipsis-after" },
    ...lastThree,
  ];
}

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

  const items = getPaginationItems(currentPage, totalPages);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 pt-6">
      {currentPage > 1 ? (
        <Link
          href={withPageHref(basePath, filters, currentPage - 1)}
          scroll={false}
          aria-label="Previous page"
          className="flex h-8 w-8 items-center justify-center rounded border border-border/40 text-ink transition-colors hover:bg-surface-muted"
        >
          <ChevronLeftIcon />
        </Link>
      ) : (
        <span
          aria-disabled="true"
          aria-label="Previous page"
          className="flex h-8 w-8 items-center justify-center rounded border border-border/30 text-ink/30 cursor-not-allowed"
        >
          <ChevronLeftIcon />
        </span>
      )}

      {items.map((item) => {
        if (item.type === "ellipsis") {
          return (
            <span
              key={item.key}
              aria-hidden="true"
              className="flex h-8 min-w-8 items-center justify-center px-1 text-sm font-semibold text-ink/50 select-none"
            >
              ...
            </span>
          );
        }

        const isCurrent = item.value === currentPage;
        return (
          <Link
            key={item.value}
            href={withPageHref(basePath, filters, item.value)}
            scroll={false}
            aria-label={`Page ${item.value}`}
            aria-current={isCurrent ? "page" : undefined}
            className={`flex h-8 min-w-8 items-center justify-center rounded px-3 text-sm font-semibold transition-colors ${
              isCurrent
                ? "bg-brand text-white"
                : "bg-surface-pale text-ink hover:bg-surface-muted"
            }`}
          >
            {item.value}
          </Link>
        );
      })}

      {currentPage < totalPages ? (
        <Link
          href={withPageHref(basePath, filters, currentPage + 1)}
          scroll={false}
          aria-label="Next page"
          className="flex h-8 w-8 items-center justify-center rounded border border-border/40 text-ink transition-colors hover:bg-surface-muted"
        >
          <ChevronRightIcon />
        </Link>
      ) : (
        <span
          aria-disabled="true"
          aria-label="Next page"
          className="flex h-8 w-8 items-center justify-center rounded border border-border/30 text-ink/30 cursor-not-allowed"
        >
          <ChevronRightIcon />
        </span>
      )}
    </nav>
  );
}
