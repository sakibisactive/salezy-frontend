import type { CategoriesData, Category, CategoryMenuItem } from "@/templates/second/types/categories";
import { AVAILABLE_CATEGORIES, CATEGORIES_DATA } from "@/templates/second/lib/mock/categories";

/**
 * Fetch all available categories in the system.
 */
export async function getAvailableCategories(): Promise<Category[]> {
  return AVAILABLE_CATEGORIES;
}

/**
 * Fetch categories formatted for sidebar navigation menus and quick links.
 */
export async function getCategoriesMenuLinks(): Promise<CategoryMenuItem[]> {
  return AVAILABLE_CATEGORIES.map((cat) => ({
    id: cat.id,
    slug: cat.slug,
    label: cat.title,
    href: cat.href,
    productCount: cat.productCount,
    icon: cat.icon,
  }));
}

/**
 * Fetch category information for the homepage "Browse By Category" section.
 */
export async function getCategoriesData(): Promise<CategoriesData> {
  return CATEGORIES_DATA;
}

/**
 * Find a specific category by its URL slug.
 */
export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  return AVAILABLE_CATEGORIES.find((cat) => cat.slug === slug || cat.id === slug);
}
