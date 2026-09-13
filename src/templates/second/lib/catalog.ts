import { routes } from "@/config/routes";
import type {
  CatalogProduct,
  Product,
  ProductAttributes,
  ProductAvailability,
  ProductBadge,
} from "@/templates/second/types/product";

/**
 * Catalog normalisation.
 *
 * A backend `products` row and a mock record rarely agree on completeness, so
 * every product entering the UI passes through `normalizeProduct`. Explicit
 * fields always win; anything missing is derived from what is present. This is
 * what lets a partial API payload render correctly without UI changes.
 */

const KNOWN_BRANDS = [
  "Apple", "Samsung", "Sony", "Xiaomi", "Poco", "OPPO", "Honor", "Motorola",
  "Nokia", "Realme", "Google", "OnePlus", "Asus", "Dell", "HP", "Lenovo",
  "Acer", "MSI", "Razer", "Logitech", "JBL", "Bose", "Anker", "Canon",
  "Nikon", "Fujifilm", "GoPro", "DJI", "TP-Link", "Tecno", "Vivo", "Sennheiser",
  "Garmin", "Fitbit", "Microsoft", "Nintendo", "Corsair", "SteelSeries", "Ugreen", "Jackery",
] as const;

/** Longest-first so "OnePlus" is not shadowed by "One", etc. */
const BRAND_MATCHERS = [...KNOWN_BRANDS].sort((a, b) => b.length - a.length);

export function deriveBrand(name: string): string {
  const haystack = name.toLowerCase();
  for (const brand of BRAND_MATCHERS) {
    if (haystack.includes(brand.toLowerCase())) return brand;
  }
  // Fall back to the leading word so every product still has a facet value.
  return name.trim().split(/\s+/)[0] || "Other";
}

/** Facet id form: "TP-Link" -> "tp-link", "6.0-6.4" -> "6.0-6.4". Matches `FilterOption.id`. */
export function toFacetId(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function deriveProductAttributes(
  name: string,
  category: string,
  brand: string,
  rawAttrs?: ProductAttributes
): ProductAttributes {
  const lower = name.toLowerCase();
  const lowerBrand = brand.toLowerCase();
  const attrs: ProductAttributes = {};

  const isPeripheral = /(mouse|keyboard|headset|headphone|earbud|speaker|cable|charger|dock|hub|sleeve|controller|stand|magsafe|tripod|mount|webcam|pad)/i.test(name);
  const isStorage = /(ssd|flash drive|storage|sd card|portable ssd|nvme)/i.test(name);
  const isPowerBank = /(power bank|powercore|solarsaga|portable power)/i.test(name);

  // 1. MEMORY
  if (isStorage) {
    if (lower.includes("2tb")) attrs.memory = "2tb";
    else if (lower.includes("1tb")) attrs.memory = "1tb";
    else if (lower.includes("512gb")) attrs.memory = "512gb";
    else if (lower.includes("256gb")) attrs.memory = "256gb";
    else attrs.memory = "1tb";
  } else if (category === "phones") {
    if (lower.includes("1tb")) attrs.memory = "1tb";
    else if (lower.includes("512gb")) attrs.memory = "512gb";
    else if (lower.includes("256gb")) attrs.memory = "256gb";
    else if (lower.includes("128gb")) attrs.memory = "128gb";
    else if (lower.includes("64gb")) attrs.memory = "64gb";
    else if (/(ultra|pro max|fold)/i.test(name)) attrs.memory = "512gb";
    else if (/(pro|plus)/i.test(name)) attrs.memory = "256gb";
    else if (/(lite|15c|a56)/i.test(name)) attrs.memory = "128gb";
    else if (rawAttrs?.memory && /^\d+(gb|tb)$/i.test(rawAttrs.memory)) attrs.memory = rawAttrs.memory.toLowerCase();
    else attrs.memory = "256gb";
  } else if (category === "computers") {
    if (lower.includes("2tb")) attrs.memory = "2tb";
    else if (lower.includes("1tb")) attrs.memory = "1tb";
    else if (lower.includes("512gb")) attrs.memory = "512gb";
    else if (lower.includes("256gb")) attrs.memory = "256gb";
    else if (lower.includes("128gb")) attrs.memory = "128gb";
    else if (/(ultra|pro max|gaming|creator|alienware|rtx 40)/i.test(name)) attrs.memory = "1tb";
    else if (rawAttrs?.memory && /^(1tb|2tb|512gb|256gb|128gb)$/i.test(rawAttrs.memory)) attrs.memory = rawAttrs.memory.toLowerCase();
    else attrs.memory = "512gb";
  } else if (category === "gaming") {
    if (/(ps5|playstation 5|xbox|series x|series s|steam deck|rog ally|switch)/i.test(name) && !isPeripheral) {
      if (lower.includes("2tb")) attrs.memory = "2tb";
      else if (lower.includes("1tb")) attrs.memory = "1tb";
      else if (lower.includes("512gb")) attrs.memory = "512gb";
      else if (lower.includes("64gb") || lower.includes("switch")) attrs.memory = "64gb";
      else attrs.memory = "1tb";
    }
  } else if (category === "smart-watches") {
    if (lower.includes("64gb") || /(ultra|fenix)/i.test(name)) attrs.memory = "64gb";
    else if (lower.includes("32gb") || /(series 9|pixel watch|forerunner)/i.test(name)) attrs.memory = "32gb";
    else if (lower.includes("16gb") || /(watch 6|watch se)/i.test(name)) attrs.memory = "16gb";
    else if (rawAttrs?.memory && /^(16gb|32gb|64gb)$/i.test(rawAttrs.memory)) attrs.memory = rawAttrs.memory.toLowerCase();
    else attrs.memory = "32gb";
  }

  // 2. CHIPSET
  if (category === "phones") {
    if (lowerBrand.includes("apple") || lower.includes("iphone")) {
      attrs.chipset = "bionic";
    } else if (lowerBrand.includes("google") || lower.includes("pixel")) {
      attrs.chipset = "tensor";
    } else if (lower.includes("dimensity")) {
      attrs.chipset = "dimensity";
    } else if (lower.includes("exynos")) {
      attrs.chipset = "exynos";
    } else if (lowerBrand.includes("samsung") || lower.includes("galaxy")) {
      attrs.chipset = (lower.includes("ultra") || lower.includes("fold") || lower.includes("s24") || lower.includes("s25")) ? "snapdragon" : "exynos";
    } else if (lowerBrand.includes("honor") || lower.includes("magic")) {
      attrs.chipset = "dimensity";
    } else {
      attrs.chipset = "snapdragon";
    }
  } else if (category === "computers") {
    if (lowerBrand.includes("apple") || lower.includes("macbook") || lower.includes("imac") || lower.includes("mac mini") || lower.includes("mac studio") || lower.includes("ipad")) {
      attrs.chipset = "m3";
    } else if (lower.includes("i9") || lower.includes("ultra 9")) {
      attrs.chipset = "intel-i9";
    } else if (lower.includes("ryzen 9")) {
      attrs.chipset = "ryzen-9";
    } else if (lower.includes("ryzen 7") || lower.includes("ryzen")) {
      attrs.chipset = "ryzen-7";
    } else if (lower.includes("alienware") || lower.includes("rtx 4090") || lower.includes("rtx 4080")) {
      attrs.chipset = "intel-i9";
    } else {
      attrs.chipset = "intel-i7";
    }
  } else if (category === "gaming" && !isPeripheral) {
    if (/(ps5|playstation 5|xbox|series x|series s|steam deck)/i.test(name)) {
      attrs.chipset = "custom-amd";
    } else if (/switch/i.test(name)) {
      attrs.chipset = "tegra";
    } else if (/rog ally/i.test(name)) {
      attrs.chipset = "ryzen-7";
    } else if (/(zephyrus|legion)/i.test(name)) {
      attrs.chipset = "intel-i9";
    }
  }

  // 3. SCREEN DIAGONAL
  if (category === "phones") {
    if (/(ultra|pro max|plus|fold)/i.test(name)) {
      attrs.screenDiagonal = "6.5-6.9";
    } else {
      attrs.screenDiagonal = "6.0-6.4";
    }
  } else if (category === "computers") {
    if (!/(mac mini|mac studio)/i.test(name)) {
      attrs.screenDiagonal = "7.0-plus";
    }
  } else if (category === "gaming" && !isPeripheral) {
    if (/(laptop|monitor|screen|switch|deck|ally)/i.test(name)) {
      attrs.screenDiagonal = "7.0-plus";
    }
  }

  // 4. SCREEN TYPE
  if (category === "phones") {
    if (lower.includes("retina") || lowerBrand.includes("apple") || lower.includes("iphone")) attrs.screenType = "retina";
    else if (/(samsung|galaxy|ultra|pro|amoled)/i.test(name)) attrs.screenType = "amoled";
    else attrs.screenType = "oled";
  } else if (category === "computers") {
    if (lowerBrand.includes("apple") || lower.includes("macbook") || lower.includes("imac") || lower.includes("ipad")) attrs.screenType = "retina";
    else if (/oled/i.test(name)) attrs.screenType = "oled";
    else if (/amoled/i.test(name)) attrs.screenType = "amoled";
    else attrs.screenType = "ips";
  } else if (category === "smart-watches") {
    attrs.screenType = lower.includes("amoled") ? "amoled" : "oled";
  } else if (category === "gaming" && attrs.screenDiagonal) {
    attrs.screenType = /oled/i.test(name) ? "oled" : "ips";
  } else if (category === "cameras" && !/(dome|security|stick up|tapo)/i.test(name)) {
    attrs.screenType = "lcd";
  }

  // 5. BATTERY CAPACITY
  if (category === "phones") {
    attrs.batteryCapacity = /(ultra|pro max|plus|5g|fold)/i.test(name) ? "5000-plus" : "4000-5000";
  } else if (category === "computers" && attrs.screenDiagonal) {
    attrs.batteryCapacity = "5000-plus";
  } else if (category === "smart-watches") {
    attrs.batteryCapacity = "300-500";
  } else if (isPowerBank) {
    attrs.batteryCapacity = "5000-plus";
  }

  // 6. PROTECTION CLASS
  if (category === "phones") {
    attrs.protectionClass = /(pro|ultra|max|s24|s25|iphone)/i.test(name) ? "ip68" : "ip67";
  } else if (category === "smart-watches") {
    attrs.protectionClass = /(ultra|fenix|5atm)/i.test(name) ? "5atm" : "ip68";
  } else if (/(waterproof|outdoor|action|hero|insta360|tapo c520ws|shield)/i.test(name)) {
    attrs.protectionClass = "ip68";
  } else if (/(ip66|dome)/i.test(name)) {
    attrs.protectionClass = "ip66";
  }

  return attrs;
}

/**
 * Collapse a product's structured fields into the flat facet ids the filter
 * engine matches against. Deriving these keeps tag lists from drifting out of
 * sync with the attributes they are supposed to describe.
 */
export function deriveTagIds(product: {
  brand: string;
  category: string;
  availability: ProductAvailability;
  badges: ProductBadge[];
  attributes: ProductAttributes;
}): string[] {
  const tags = new Set<string>();
  tags.add(product.availability);
  tags.add(toFacetId(product.brand));
  tags.add(toFacetId(product.category));
  for (const badge of product.badges) tags.add(badge);
  for (const value of Object.values(product.attributes)) {
    if (value) tags.add(toFacetId(value));
  }
  return [...tags];
}

/**
 * Fill in every derived field a product may be missing.
 * Safe to run on backend payloads and mock records alike.
 */
export function normalizeProduct(raw: Product): CatalogProduct {
  const slug = raw.slug ?? raw.id;
  const brand = raw.brand ?? deriveBrand(raw.name);
  const category = raw.category ?? "accessories";
  const availability: ProductAvailability = raw.availability ?? "in-stock";
  const attributes = deriveProductAttributes(raw.name, category, brand, raw.attributes);

  const badges: ProductBadge[] = raw.badges ? [...raw.badges] : [];
  // Preserve merchandising flags that older records expressed as loose tags.
  for (const legacy of raw.tagIds ?? []) {
    if (
      (legacy === "best-selling" || legacy === "new-arrival" || legacy === "featured" || legacy === "deal") &&
      !badges.includes(legacy)
    ) {
      badges.push(legacy);
    }
  }

  const derived = deriveTagIds({ brand, category, availability, badges, attributes });
  // Keep any hand-authored tags that carry information the fields do not.
  const tagIds = [...new Set([...derived, ...(raw.tagIds ?? [])])];

  return {
    ...raw,
    slug,
    brand,
    category,
    availability,
    badges,
    attributes,
    tagIds,
    href: raw.href || routes.product(slug),
  };
}

export function normalizeCatalog(products: Product[]): CatalogProduct[] {
  return products.map(normalizeProduct);
}

/**
 * Count how many products match each option of a facet, so filter sidebars can
 * show real counts instead of a placeholder.
 */
export function countFacet(products: CatalogProduct[], optionIds: string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const id of optionIds) counts[id] = 0;
  for (const product of products) {
    for (const id of optionIds) {
      if (product.tagIds.includes(id)) counts[id] += 1;
    }
  }
  return counts;
}

export function searchProducts(products: CatalogProduct[], query: string): CatalogProduct[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return products;
  const terms = needle.split(/\s+/);
  return products.filter((product) => {
    const haystack = [product.name, product.brand, product.category, product.shortDescription ?? ""]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
