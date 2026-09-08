export type CategorySize = "large" | "small";

export type CategoryIcon =
  | "tablet"
  | "laptop"
  | "computers"
  | "phones"
  | "accessories"
  | "smart-watches"
  | "cameras"
  | "headphones"
  | "gaming"
  | "camera"
  | "watch";

export interface Category {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  productCount: number;
  icon: CategoryIcon;
  imageSrc: string;
  imageAlt: string;
  size: CategorySize;
  href: string;
}

export interface CategoryMenuItem {
  id: string;
  slug: string;
  label: string;
  href: string;
  productCount?: number;
  icon?: string;
}

export interface CategoriesData {
  eyebrow: string;
  heading: string;
  categories: Category[];
}
