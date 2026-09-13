import type { OurProductsData, ProductFilterTab } from "@/templates/second/types/ourProducts";
import type { Product } from "@/templates/second/types/product";
import { ALL_PRODUCTS } from "@/templates/second/lib/mock/categoryListing";
import { AVAILABLE_CATEGORIES } from "@/templates/second/lib/mock/categories";
import { routes } from "@/config/routes";

/**
 * Tabs mirror the live category list, so adding a category to the backend adds
 * a tab here with no edit.
 */
const TABS: ProductFilterTab[] = [
  { id: "all", label: "All" },
  ...AVAILABLE_CATEGORIES.map((category) => ({ id: category.slug, label: category.title })),
];

/** A balanced spread so every tab has something to show. */
const PER_CATEGORY = 4;

const OUR_PRODUCTS: Product[] = AVAILABLE_CATEGORIES.flatMap((category) =>
  ALL_PRODUCTS.filter((product) => product.category === category.slug)
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    .slice(0, PER_CATEGORY)
    // `tagIds` already carries the category, which is what the tab filter matches on.
    .map((product) => ({ ...product, tagIds: [...product.tagIds, "all"] }))
);

export const OUR_PRODUCTS_DATA: OurProductsData = {
  eyebrow: "Our Products",
  heading: "Explore Our Products",
  ctaLabel: "View All Products",
  ctaHref: routes.category("all"),
  activeTabId: "all",
  tabs: TABS,
  products: OUR_PRODUCTS,
};
