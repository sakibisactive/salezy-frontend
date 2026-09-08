import type { CategoryListingFilters } from "@/templates/second/types/categoryListing";

const ARRAY_KEYS = [
  "availability",
  "screenDiagonal",
  "brand",
  "memory",
  "screenType",
  "chipset",
  "batteryCapacity",
  "protectionClass",
] as const;
export type ArrayFilterKey = (typeof ARRAY_KEYS)[number];

export type RawSearchParams = Record<string, string | string[] | undefined>;

function readAll(searchParams: RawSearchParams, key: string): string[] {
  const value = searchParams[key];
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

export function parseCategoryFilters(searchParams: RawSearchParams): CategoryListingFilters {
  const filters: CategoryListingFilters = {};

  const minPrice = readAll(searchParams, "minPrice")[0];
  if (minPrice && !Number.isNaN(Number(minPrice))) filters.minPrice = Number(minPrice);

  const maxPrice = readAll(searchParams, "maxPrice")[0];
  if (maxPrice && !Number.isNaN(Number(maxPrice))) filters.maxPrice = Number(maxPrice);

  for (const key of ARRAY_KEYS) {
    const values = readAll(searchParams, key);
    if (values.length) filters[key] = values;
  }

  const sort = readAll(searchParams, "sort")[0];
  if (sort) filters.sort = sort;

  const page = readAll(searchParams, "page")[0];
  if (page && !Number.isNaN(Number(page))) filters.page = Math.max(1, Math.floor(Number(page)));

  return filters;
}

export function filtersToSearchParams(filters: CategoryListingFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));
  for (const key of ARRAY_KEYS) {
    for (const value of filters[key] ?? []) params.append(key, value);
  }
  if (filters.sort) params.set("sort", filters.sort);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));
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
  const current = filters[key] ?? [];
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
  const [key, optionId] = appliedId.split(":") as [ArrayFilterKey, string];
  return toggleArrayFilterHref(basePath, filters, key, optionId);
}

export function clearAllFiltersHref(basePath: string, filters: CategoryListingFilters): string {
  return buildHref(basePath, { sort: filters.sort });
}
