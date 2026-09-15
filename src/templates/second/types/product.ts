export type ProductAvailability = "in-stock" | "pre-order" | "up-coming";

export type ProductBadge = "best-selling" | "new-arrival" | "featured" | "deal";

export interface ProductAttributes {
  memory?: string;
  screenDiagonal?: string;
  screenType?: string;
  chipset?: string;
  batteryCapacity?: string;
  protectionClass?: string;
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  slug?: string;
  name: string;
  imageSrc: string;
  imageAlt: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  href: string;

  brand?: string;
  category?: string;
  availability?: ProductAvailability;
  badges?: ProductBadge[];
  attributes?: ProductAttributes;
  createdAt?: string;
  stock?: number;
  shortDescription?: string;

  tagIds?: string[];
  freeDelivery?: boolean;
}

export type CatalogProduct = Product & {
  slug: string;
  brand: string;
  category: string;
  availability: ProductAvailability;
  badges: ProductBadge[];
  attributes: ProductAttributes;
  tagIds: string[];
};
