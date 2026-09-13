import { resource } from "@/lib/api/resource";
import { filtersToSearchParams } from "@/templates/second/lib/categoryFilters";
import type {
  CategoryListingData,
  CategoryListingFilters,
} from "@/templates/second/types/categoryListing";
import { buildCategoryListingMock } from "@/templates/second/lib/mock/categoryListing";

/**
 * Listing data for a category, curated rail or search result.
 *
 * Filters, sort and pagination are forwarded as query params, so a backend can
 * take over the whole query without any page or component change.
 */
export async function getCategoryListingData(
  slug: string,
  filters: CategoryListingFilters
): Promise<CategoryListingData> {
  const query = filtersToSearchParams(filters).toString();
  const path = `/catalog/${encodeURIComponent(slug)}${query ? `?${query}` : ""}`;

  return resource<CategoryListingData>(path, () => buildCategoryListingMock(slug, filters), {
    validate: (data) => Array.isArray(data.products) && Array.isArray(data.filterGroups),
    next: { revalidate: 30 },
  });
}
