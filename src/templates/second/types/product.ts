export interface Product {
  id: string;
  name: string;
  imageSrc: string;
  imageAlt: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  href: string;
  tagIds?: string[];
  freeDelivery?: boolean;
}
