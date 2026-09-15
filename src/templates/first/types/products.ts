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

  price: number;

  pricePrefix?: string;

  currency?: string;

  href: string;

  buyHref: string;
  image: ProductImage;

  tags: ProductFilterId[];
}

export interface BestSellingContent {
  heading?: string;
  filters: ProductFilter[];
  products: Product[];
}
