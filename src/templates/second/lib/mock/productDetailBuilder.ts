import type { CatalogProduct } from "@/templates/second/types/product";
import type {
  ProductDetailData,
  ProductGalleryImage,
  ProductRatingSummary,
  ProductReviewItem,
  ProductSpecGroup,
} from "@/templates/second/types/productDetail";
import { CATEGORY_CHIPS, relatedProducts } from "@/templates/second/lib/mock/categoryListing";
import { mockProductDetail } from "@/templates/second/lib/mock/productDetail";
import { discountPercent } from "@/lib/format";
import { routes } from "@/config/routes";

/**
 * Builds a complete detail page for any catalog product.
 *
 * Every one of the catalog's products resolves to a coherent page — specs,
 * gallery, options and reviews are derived from the product's own attributes
 * instead of falling back to one hardcoded iPhone record.
 */

/** Deterministic hash so the same product always renders the same sample content. */
function seedOf(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function pick<T>(items: readonly T[], seed: number, offset = 0): T {
  return items[(seed + offset) % items.length];
}

const REVIEWERS = [
  { name: "Grace Carey", avatar: "/second/images/product-detail/avatar-grace-carey.png" },
  { name: "Ronald Richards", avatar: "/second/images/product-detail/avatar-ronald-richards.png" },
  { name: "Darcy King", avatar: "/second/images/product-detail/avatar-darcy-king.png" },
  { name: "John Malcolm", avatar: "/second/images/product-detail/avatar-john-malcolm.png" },
  { name: "Ashley Cooper", avatar: "/second/images/reviews/avatar-ashley-cooper.png" },
  { name: "Brian Clark", avatar: "/second/images/blogs/avatar-brian-clark.png" },
] as const;

const COMMENTS = [
  "Arrived quickly and exactly as described. Build quality is better than I expected at this price, and setup took about five minutes.",
  "I have been using it daily for a month now. Battery life holds up well and I have had no connectivity issues at all.",
  "Great value. Not quite flagship-tier in low light, but for everything else it genuinely punches above its price.",
  "Packaging was solid and everything was included. Took one star off because the manual is thin, but the product itself is excellent.",
  "Second one I have bought — the first was for work. Does exactly what it promises and feels like it will last.",
  "Sound and feel are both a clear step up from my previous model. Would happily recommend it to anyone on the fence.",
] as const;

const COLORS = [
  { id: "deep-purple", name: "Deep Purple", hex: "#575366" },
  { id: "graphite", name: "Graphite", hex: "#2E2C2F" },
  { id: "silver", name: "Silver", hex: "#D9D9D9" },
  { id: "gold", name: "Gold", hex: "#E3CCAE" },
  { id: "midnight", name: "Midnight", hex: "#1F2430" },
] as const;

const REGIONS = [
  { id: "esim-usa", name: "eSIM · USA" },
  { id: "dual-sim-eu", name: "Dual SIM · EU" },
  { id: "global", name: "Global" },
] as const;

/** Storage ladders differ by category, so options stay plausible per product. */
const STORAGE_BY_CATEGORY: Record<string, string[]> = {
  phones: ["128GB", "256GB", "512GB", "1TB"],
  computers: ["256GB", "512GB", "1TB", "2TB"],
  gaming: ["512GB", "1TB", "2TB"],
  cameras: ["64GB", "128GB", "256GB"],
  accessories: ["64GB", "128GB", "256GB"],
  "smart-watches": ["16GB", "32GB", "64GB"],
  headphones: ["Standard"],
};

function buildGallery(product: CatalogProduct): ProductGalleryImage[] {
  // The mock asset library has one render per product, so the gallery reuses it
  // at different crops. A backend returning several images replaces this wholesale.
  const angles = ["Front view", "Angle view", "Detail view", "In the box"];
  return angles.map((angle, index) => ({
    id: `${product.slug}-img-${index}`,
    src: product.imageSrc,
    alt: `${product.name} — ${angle}`,
    width: index === 0 ? 413 : 250,
    height: index === 0 ? 516 : 250,
  }));
}

function buildSpecs(product: CatalogProduct): ProductSpecGroup[] {
  const attrs = product.attributes;
  const general = [
    { id: "brand", label: "Brand", value: product.brand },
    { id: "category", label: "Category", value: product.category.replace(/-/g, " ") },
    { id: "availability", label: "Availability", value: product.availability.replace(/-/g, " ") },
  ];
  if (product.createdAt) {
    general.push({ id: "released", label: "Released", value: product.createdAt.slice(0, 7) });
  }

  const technical = [
    attrs.memory && { id: "memory", label: "Built-in memory", value: attrs.memory.toUpperCase() },
    attrs.screenDiagonal && {
      id: "screen",
      label: "Screen diagonal",
      value: attrs.screenDiagonal.replace("-plus", "″ and above").replace("-", "–"),
    },
    attrs.screenType && { id: "screenType", label: "Screen type", value: attrs.screenType.toUpperCase() },
    attrs.chipset && { id: "chipset", label: "Chipset", value: attrs.chipset.replace(/-/g, " ") },
    attrs.batteryCapacity && {
      id: "battery",
      label: "Battery capacity",
      value: `${attrs.batteryCapacity.replace("-plus", "+").replace("-", "–")} mAh`,
    },
    attrs.protectionClass && {
      id: "protection",
      label: "Protection class",
      value: attrs.protectionClass.toUpperCase(),
    },
  ].filter(Boolean) as { id: string; label: string; value: string }[];

  const groups: ProductSpecGroup[] = [{ id: "general", category: "General", items: general }];
  if (technical.length) {
    groups.push({ id: "technical", category: "Technical", items: technical });
  }
  groups.push({
    id: "logistics",
    category: "Shipping & Returns",
    items: [
      {
        id: "delivery",
        label: "Delivery",
        value: product.freeDelivery ? "Free delivery" : "Standard delivery rates apply",
      },
      { id: "returns", label: "Returns", value: "30-day free returns" },
      {
        id: "stock",
        label: "Units in stock",
        value: product.stock && product.stock > 0 ? String(product.stock) : "Awaiting restock",
      },
    ],
  });
  return groups;
}

/** A distribution that actually sums to the review total. */
function buildReviewSummary(product: CatalogProduct): ProductRatingSummary {
  const total = Math.max(product.reviewCount, 1);
  const weights =
    product.rating >= 4.6
      ? [0.74, 0.16, 0.06, 0.04]
      : product.rating >= 4.2
        ? [0.58, 0.24, 0.11, 0.07]
        : [0.41, 0.29, 0.18, 0.12];

  const labels = ["Excellent", "Good", "Average", "Poor"];
  const counts = weights.map((weight) => Math.round(total * weight));
  // Absorb rounding drift into the largest bucket so the counts sum exactly.
  counts[0] += total - counts.reduce((sum, count) => sum + count, 0);

  return {
    averageRating: product.rating,
    totalReviews: total,
    distribution: labels.map((label, index) => ({
      label,
      count: counts[index],
      percentage: Math.round((counts[index] / total) * 100),
    })),
  };
}

function buildReviews(product: CatalogProduct): ProductReviewItem[] {
  const seed = seedOf(product.slug);
  const count = Math.min(4, Math.max(2, product.reviewCount % 5 || 3));

  return Array.from({ length: count }, (_, index) => {
    const reviewer = pick(REVIEWERS, seed, index);
    const month = ((seed + index) % 12) + 1;
    const day = ((seed + index * 7) % 27) + 1;
    return {
      id: `${product.slug}-review-${index + 1}`,
      author: { name: reviewer.name, avatar: reviewer.avatar },
      date: `${day} ${
        ["January","February","March","April","May","June","July","August","September","October","November","December"][month - 1]
      }, 2026`,
      rating: Math.max(3, Math.min(5, Math.round(product.rating) - (index % 2))),
      comment: pick(COMMENTS, seed, index * 3),
      images:
        index === 2
          ? [
              "/second/images/product-detail/review-attachment-1.png",
              "/second/images/product-detail/review-attachment-2.png",
            ]
          : undefined,
    };
  });
}

export function buildProductDetail(product: CatalogProduct): ProductDetailData {
  const seed = seedOf(product.slug);
  const chip = CATEGORY_CHIPS.find((candidate) => candidate.slug === product.category);
  const storages = STORAGE_BY_CATEGORY[product.category] ?? ["Standard"];
  const colors = [pick(COLORS, seed), pick(COLORS, seed, 1), pick(COLORS, seed, 2)].filter(
    (color, index, list) => list.findIndex((candidate) => candidate.id === color.id) === index
  );

  const defaultStorage = product.attributes.memory?.toUpperCase();
  const storageOptions = storages.map((name) => ({ id: name.toLowerCase(), name }));

  return {
    ...mockProductDetail,

    id: product.id,
    slug: product.slug,
    brand: product.brand,
    name: product.name,
    price: product.price,
    originalPrice: product.originalPrice,
    discountPercentage: discountPercent(product.price, product.originalPrice),
    rating: product.rating,
    reviewCount: product.reviewCount,
    inStock: product.availability === "in-stock",
    stock: product.stock,
    shortDescription: product.shortDescription ?? mockProductDetail.shortDescription,

    breadcrumb: [
      { label: "Home", href: routes.home, icon: "home" },
      { label: chip?.label ?? product.category, href: routes.category(product.category) },
      { label: product.name, href: routes.product(product.slug) },
    ],
    categoryChips: CATEGORY_CHIPS,
    activeCategoryChipId: chip?.id ?? product.category,

    images: buildGallery(product),
    colors: colors.map((color) => ({ ...color })),
    defaultColorId: colors[0].id,
    regions: REGIONS.map((region) => ({ ...region })),
    defaultRegionId: REGIONS[0].id,
    storages: storageOptions,
    defaultStorageId:
      storageOptions.find((option) => option.name === defaultStorage)?.id ?? storageOptions[0].id,

    specifications: buildSpecs(product),
    reviewsSummary: buildReviewSummary(product),
    reviews: buildReviews(product),
    relatedProducts: relatedProducts(product, 5),
  };
}
