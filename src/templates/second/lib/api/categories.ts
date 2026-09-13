import { resource, resourceList } from "@/lib/api/resource";
import type {
  CategoriesData,
  Category,
  CategoryMenuItem,
} from "@/templates/second/types/categories";
import { AVAILABLE_CATEGORIES, CATEGORIES_DATA } from "@/templates/second/lib/mock/categories";

/** Every category in the system. */
export async function getAvailableCategories(): Promise<Category[]> {
  return resourceList<Category>("/categories", AVAILABLE_CATEGORIES);
}

/** Categories flattened for nav menus and quick links. */
export async function getCategoriesMenuLinks(): Promise<CategoryMenuItem[]> {
  const categories = await getAvailableCategories();
  return categories.map((cat) => ({
    id: cat.id,
    slug: cat.slug,
    label: cat.title,
    href: cat.href,
    productCount: cat.productCount,
    icon: cat.icon,
  }));
}

/** Content for the home page "Browse By Category" section. */
export async function getCategoriesData(): Promise<CategoriesData> {
  return resource<CategoriesData>("/sections/categories", CATEGORIES_DATA, {
    validate: (data) => Array.isArray(data.categories) && data.categories.length > 0,
  });
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  const categories = await getAvailableCategories();
  return categories.find((cat) => cat.slug === slug || cat.id === slug);
}
