import type { CategoryListingData, CategoryListingFilters } from "@/templates/second/types/categoryListing";
import { buildCategoryListingMock } from "@/templates/second/lib/mock/categoryListing";

export async function getCategoryListingData(
  slug: string,
  filters: CategoryListingFilters
): Promise<CategoryListingData> {
  return buildCategoryListingMock(slug, filters);
}
