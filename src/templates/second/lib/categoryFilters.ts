import type { CategoryListingFilters } from "@/templates/second/types/categoryListing";

/**
 * Array filter key. Can be any attribute key (e.g. brand, availability, memory,
 * color, size, etc.) configured by the client or catalog.
 */
export type ArrayFilterKey = string;

export type RawSearchParams = Record<string, string | string[] | undefined>;

const RESERVED_SCALAR_KEYS = new Set(["search", "minPrice", "maxPrice", "sort", "page"]);

function readAll(searchParams: RawSearchParams, key: string): string[] {
  const value = searchParams[key];
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

export function parseCategoryFilters(searchParams: RawSearchParams): CategoryListingFilters {
  const filters: CategoryListingFilters = {};

  const search = readAll(searchParams, "search")[0];
  if (search && search.trim()) filters.search = search.trim();

  const minPrice = readAll(searchParams, "minPrice")[0];
  if (minPrice && !Number.isNaN(Number(minPrice))) filters.minPrice = Number(minPrice);

  const maxPrice = readAll(searchParams, "maxPrice")[0];
  if (maxPrice && !Number.isNaN(Number(maxPrice))) filters.maxPrice = Number(maxPrice);

  const sort = readAll(searchParams, "sort")[0];
  if (sort) filters.sort = sort;

  const page = readAll(searchParams, "page")[0];
  if (page && !Number.isNaN(Number(page))) filters.page = Math.max(1, Math.floor(Number(page)));

  // Dynamically parse all array/facet parameters from searchParams
  for (const [key, rawValue] of Object.entries(searchParams)) {
    if (RESERVED_SCALAR_KEYS.has(key)) continue;
    const values = (Array.isArray(rawValue) ? rawValue : [rawValue])
      .filter((v): v is string => typeof v === "string" && v.trim() !== "");
    if (values.length > 0) {
      filters[key] = values;
    }
  }

  return filters;
}

export function filtersToSearchParams(filters: CategoryListingFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));
  if (filters.sort) params.set("sort", filters.sort);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));

  // Dynamically serialize any facet filters
  for (const [key, value] of Object.entries(filters)) {
    if (RESERVED_SCALAR_KEYS.has(key)) continue;
    if (Array.isArray(value)) {
      for (const item of value) {
        if (typeof item === "string" && item.trim()) {
          params.append(key, item);
        }
      }
    }
  }

  return params;
}

function buildHref(basePath: string, filters: CategoryListingFilters): string {
  const qs = filtersToSearchParams(filters).toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function toggleArrayFilterHref(
  basePath: string,
  filters: CategoryListingFilters,
  key: ArrayFilterKey,
  optionId: string
): string {
  const current = (filters[key] as string[] | undefined) ?? [];
  const next = current.includes(optionId)
    ? current.filter((id) => id !== optionId)
    : [...current, optionId];
  return buildHref(basePath, { ...filters, [key]: next.length ? next : undefined, page: undefined });
}

export function withSortHref(basePath: string, filters: CategoryListingFilters, sortId: string): string {
  return buildHref(basePath, { ...filters, sort: sortId, page: undefined });
}

export function withPageHref(basePath: string, filters: CategoryListingFilters, page: number): string {
  return buildHref(basePath, { ...filters, page });
}

export function withPriceRangeHref(
  basePath: string,
  filters: CategoryListingFilters,
  minPrice: number,
  maxPrice: number
): string {
  return buildHref(basePath, { ...filters, minPrice, maxPrice, page: undefined });
}

export function removeAppliedFilterHref(
  basePath: string,
  filters: CategoryListingFilters,
  appliedId: string
): string {
  if (appliedId === "price") {
    return buildHref(basePath, { ...filters, minPrice: undefined, maxPrice: undefined, page: undefined });
  }
  if (appliedId === "search") {
    return buildHref(basePath, { ...filters, search: undefined, page: undefined });
  }
  const colonIndex = appliedId.indexOf(":");
  if (colonIndex !== -1) {
    const key = appliedId.slice(0, colonIndex);
    const optionId = appliedId.slice(colonIndex + 1);
    return toggleArrayFilterHref(basePath, filters, key, optionId);
  }
  return buildHref(basePath, filters);
}

export function clearAllFiltersHref(basePath: string, filters: CategoryListingFilters): string {
  return buildHref(basePath, { sort: filters.sort });
}
