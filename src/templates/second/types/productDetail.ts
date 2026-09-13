import type { Product } from "@/templates/second/types/product";
import type { CategoryBreadcrumbItem, CategoryChip } from "@/templates/second/types/categoryListing";

export interface ProductGalleryImage {
  id: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ProductColorOption {
  id: string;
  name: string;
  hex: string;
  bgClass?: string;
}

export interface ProductRegionOption {
  id: string;
  name: string;
}

export interface ProductStorageOption {
  id: string;
  name: string;
}

export interface ProductQuickSpec {
  id: string;
  icon: "screen" | "cpu" | "mainCamera" | "frontCamera" | "cores" | "battery";
  label: string;
  value: string;
}

export interface ProductServiceBadge {
  id: string;
  icon: "delivery" | "stock" | "guarantee";
  title: string;
  subtitle: string;
}

export interface ProductSpecItem {
  id: string;
  label: string;
  value: string;
}

export interface ProductSpecGroup {
  id: string;
  category: string;
  items: ProductSpecItem[];
}

export interface ProductDescriptionSection {
  id: string;
  title: string;
  content: string;
}

export interface ProductReviewAuthor {
  name: string;
  avatar: string;
}

export interface ProductReviewItem {
  id: string;
  author: ProductReviewAuthor;
  date: string;
  rating: number;
  comment: string;
  images?: string[];
}

export interface ProductRatingRatingCount {
  label: string;
  count: number;
  percentage: number;
}

export interface ProductRatingSummary {
  averageRating: number;
  totalReviews: number;
  distribution: ProductRatingRatingCount[];
}

export interface ProductWarrantyInfo {
  warrantyPeriod: string;
  returnPolicy: string;
  coverage: string[];
  claimProcess: string[];
}

export interface ProductDetailData {
  id: string;
  slug: string;
  brand: string;
  name: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  /** Units available. Drives the quantity stepper's ceiling. */
  stock?: number;
  /** Per-order cap, when the seller limits quantity below available stock. */
  maxOrderQuantity?: number;
  shortDescription: string;
  fullDescription: ProductDescriptionSection[];
  
  breadcrumb: CategoryBreadcrumbItem[];
  categoryChips: CategoryChip[];
  activeCategoryChipId?: string;

  images: ProductGalleryImage[];
  colors: ProductColorOption[];
  defaultColorId: string;
  regions: ProductRegionOption[];
  defaultRegionId: string;
  storages: ProductStorageOption[];
  defaultStorageId: string;

  quickSpecs: ProductQuickSpec[];
  serviceBadges: ProductServiceBadge[];

  specifications: ProductSpecGroup[];
  warranty: ProductWarrantyInfo;
  reviewsSummary: ProductRatingSummary;
  reviews: ProductReviewItem[];
  relatedProducts: Product[];
}
