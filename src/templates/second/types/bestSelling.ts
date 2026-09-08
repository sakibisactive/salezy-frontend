import type { Product } from "@/templates/second/types/product";

export interface BestSellingData {
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  products: Product[];
}
