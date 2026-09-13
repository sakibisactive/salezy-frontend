import type { BestSellingData } from "@/templates/second/types/bestSelling";
import type { Product } from "@/templates/second/types/product";
import { ALL_PRODUCTS } from "@/templates/second/lib/mock/categoryListing";
import { routes } from "@/config/routes";

/** Top sellers, ranked from the catalog rather than a second hand-kept list. */
export const BEST_SELLING_PRODUCTS: Product[] = ALL_PRODUCTS.filter(
  (product) => product.badges.includes("best-selling")
)
  .sort((a, b) => b.reviewCount - a.reviewCount || b.rating - a.rating)
  .slice(0, 10);

export const BEST_SELLING_DATA: BestSellingData = {
  eyebrow: "Best Selling",
  heading: "Best Selling Products",
  ctaLabel: "View All",
  ctaHref: routes.bestSelling,
  products: BEST_SELLING_PRODUCTS,
};
