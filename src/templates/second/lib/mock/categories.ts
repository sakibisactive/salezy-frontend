import type { CategoriesData, Category } from "@/templates/second/types/categories";
import { CATALOG_PRODUCTS } from "@/templates/second/lib/mock/catalog";
import { routes } from "@/config/routes";

/**
 * Single source of truth for the categories the storefront offers.
 *
 * Add or remove an entry here (or serve a different list from the backend) and
 * every surface follows: the home-page grid, the header and hero menus, the
 * listing chips, filters, footer links and the product-detail strip.
 */

/** Live product tallies, so a category never advertises a stale count. */
const PRODUCT_COUNTS: Record<string, number> = CATALOG_PRODUCTS.reduce<Record<string, number>>(
  (counts, product) => {
    const key = product.category ?? "uncategorised";
    counts[key] = (counts[key] ?? 0) + 1;
    return counts;
  },
  {}
);

export function productCountFor(slug: string): number {
  return PRODUCT_COUNTS[slug] ?? 0;
}

/** Definitions without counts; counts are attached below from the catalog. */
const CATEGORY_DEFINITIONS: Omit<Category, "productCount">[] = [
  {
    id: "computers",
    slug: "computers",
    title: "Computers",
    subtitle: "Powerful laptops, ultrabooks & desktops for work and gaming.",
    icon: "laptop",
    imageSrc: "/second/images/categories/laptops.png",
    imageAlt: "Computers and Laptops",
    size: "large",
    href: routes.category("computers"),
  },
  {
    id: "phones",
    slug: "phones",
    title: "Phones",
    subtitle: "Flagship smartphones, 5G devices and mobile tech.",
    icon: "tablet",
    imageSrc: "/second/images/categories/tablets-apple-devices.png",
    imageAlt: "Phones and Smart Devices",
    size: "large",
    href: routes.category("phones"),
  },
  {
    id: "accessories",
    slug: "accessories",
    title: "Accessories",
    subtitle: "High-performance accessories, chargers, cables & peripherals.",
    icon: "accessories",
    imageSrc: "/second/images/categories/accessories.png",
    imageAlt: "Accessories",
    size: "small",
    href: routes.category("accessories"),
  },
  {
    id: "smart-watches",
    slug: "smart-watches",
    title: "Smart Watches",
    subtitle: "Smart & stylish watches for fitness tracking and everyday lifestyle.",
    icon: "watch",
    imageSrc: "/second/images/categories/watch.png",
    imageAlt: "Smart Watches",
    size: "small",
    href: routes.category("smart-watches"),
  },
  {
    id: "cameras",
    slug: "cameras",
    title: "Cameras",
    subtitle: "Capture moments with mirrorless cameras, lenses and video gear.",
    icon: "camera",
    imageSrc: "/second/images/categories/camera.png",
    imageAlt: "Cameras",
    size: "small",
    href: routes.category("cameras"),
  },
  {
    id: "headphones",
    slug: "headphones",
    title: "Headphones",
    subtitle: "Studio acoustics, active noise cancelling and wireless earbuds.",
    icon: "accessories",
    imageSrc: "/second/images/featured/honor-earbuds-4.png",
    imageAlt: "Headphones and Audio",
    size: "small",
    href: routes.category("headphones"),
  },
  {
    id: "gaming",
    slug: "gaming",
    title: "Gaming",
    subtitle: "Top-tier gaming rigs, next-gen consoles and accessories.",
    icon: "gaming",
    imageSrc: "/second/images/categories/gaming-equipment.png",
    imageAlt: "Gaming Gear",
    size: "small",
    href: routes.category("gaming"),
  },
];

export const AVAILABLE_CATEGORIES: Category[] = CATEGORY_DEFINITIONS.map((category) => ({
  ...category,
  productCount: productCountFor(category.slug),
}));

export const CATEGORIES_DATA: CategoriesData = {
  eyebrow: "Categories",
  heading: "Browse By Category",
  categories: AVAILABLE_CATEGORIES,
};
