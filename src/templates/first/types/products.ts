export type ProductFilterId =
  | "all"
  | "smartphone"
  | "accessories"
  | "featured"
  | "hot-sell"
  | "trend";

export interface ProductFilter {
  id: ProductFilterId;
  label: string;
}

export interface ProductImage {
  src: string;

  alt: string;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  title: string;

  /** Numeric amount so it can be formatted for any locale and currency. */
  price: number;

  /** Optional qualifier rendered before the amount, e.g. "From". */
  pricePrefix?: string;

  /** Per-product ISO-4217 override; defaults to the site currency. */
  currency?: string;

  href: string;

  buyHref: string;
  image: ProductImage;

  tags: ProductFilterId[];
}

export interface BestSellingContent {
  /** Section copy, server-driven with a constant as fallback. */
  heading?: string;
  filters: ProductFilter[];
  products: Product[];
}
