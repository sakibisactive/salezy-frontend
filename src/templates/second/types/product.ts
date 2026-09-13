/** Stock state, mirrored from the backend `availability` column. */
export type ProductAvailability = "in-stock" | "pre-order" | "up-coming";

/** Merchandising flags that drive the curated home-page rails. */
export type ProductBadge = "best-selling" | "new-arrival" | "featured" | "deal";

/**
 * Filterable product attributes.
 *
 * Keys match the `FilterGroup.id` values exactly, so the filter engine can
 * resolve any group generically instead of hardcoding a branch per facet.
 */
export interface ProductAttributes {
  memory?: string;
  screenDiagonal?: string;
  screenType?: string;
  chipset?: string;
  batteryCapacity?: string;
  protectionClass?: string;
  /** Allows any client-specific product attribute. */
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  /** URL segment. Defaults to `id` when the backend omits it. */
  slug?: string;
  name: string;
  imageSrc: string;
  imageAlt: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  href: string;

  /** Structured columns a real products table would provide. */
  brand?: string;
  category?: string;
  availability?: ProductAvailability;
  badges?: ProductBadge[];
  attributes?: ProductAttributes;
  /** ISO date — drives "new arrival" ordering without hardcoded id lists. */
  createdAt?: string;
  stock?: number;
  shortDescription?: string;

  /**
   * Flattened facet ids used by the filter engine.
   * Derived from the structured fields above; never hand-maintained.
   */
  tagIds?: string[];
  freeDelivery?: boolean;
}

/** A product guaranteed to carry its derived facets. */
export type CatalogProduct = Product & {
  slug: string;
  brand: string;
  category: string;
  availability: ProductAvailability;
  badges: ProductBadge[];
  attributes: ProductAttributes;
  tagIds: string[];
};
