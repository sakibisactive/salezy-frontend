import type { Product } from "@/templates/second/types/product";

export interface ProductFilterTab {
  id: string;
  label: string;
}

export interface OurProductsData {
  eyebrow: string;
  heading: string;
  tabs: ProductFilterTab[];
  activeTabId: string;
  products: Product[];
  ctaLabel: string;
  ctaHref: string;
}
