import type {
  AppliedFilter,
  CategoryChip,
  CategoryListingData,
  CategoryListingFilters,
  FilterGroup,
  FilterOption,
  SortOption,
} from "@/templates/second/types/categoryListing";
import type { CatalogProduct, Product } from "@/templates/second/types/product";
import { countFacet, normalizeCatalog, searchProducts, toFacetId } from "@/templates/second/lib/catalog";
import { CATALOG_PRODUCTS } from "@/templates/second/lib/mock/catalog";
import { AVAILABLE_CATEGORIES } from "@/templates/second/lib/mock/categories";
import { routes } from "@/config/routes";
import { formatMoney } from "@/lib/format";

/**
 * The listing engine that backs `/category/[slug]`, `/best-selling`,
 * `/new-arrivals` and header search.
 *
 * Everything on this page — chips, facets, option counts, price bounds — is
 * derived from the catalog, so the sidebar can never advertise a filter that
 * returns nothing, and a larger backend catalog widens the facets on its own.
 */

export const DEFAULT_PAGE_SIZE = Number(process.env.NEXT_PUBLIC_PAGE_SIZE ?? 9);

export type ArrayGroupId = string;

/** Normalised once at module load; a live backend feeds the same pipeline. */
export const ALL_PRODUCTS: CatalogProduct[] = normalizeCatalog(CATALOG_PRODUCTS);

export const CATEGORY_CHIPS: CategoryChip[] = AVAILABLE_CATEGORIES.map((cat) => ({
  id: cat.id,
  slug: cat.slug,
  label: cat.title,
  icon: cat.id as CategoryChip["icon"],
}));

export const SORT_OPTIONS: SortOption[] = [
  { id: "price_asc", label: "Price (Low > High)" },
  { id: "price_desc", label: "Price (High > Low)" },
  { id: "rating_desc", label: "Top Rated" },
  { id: "reviews_desc", label: "Most Reviewed" },
  { id: "newest", label: "Newest Arrivals" },
];

/** Human labels for facet values that should not be title-cased mechanically. */
const FACET_LABELS: Record<string, string> = {
  "in-stock": "In Stock",
  "pre-order": "Pre Order",
  "up-coming": "Up Coming",
  "6.0-6.4": '6.0" – 6.4" (Inches)',
  "6.5-6.9": '6.5" – 6.9" (Inches)',
  "7.0-plus": '7.0" and above (Inches)',
  "6-0-6-4": '6.0" – 6.4" (Inches)',
  "6-5-6-9": '6.5" – 6.9" (Inches)',
  "7-0-plus": '7.0" and above (Inches)',
  "5000-plus": "5000 mAh and above",
  "3000-4000": "3000–4000 mAh",
  "4000-5000": "4000–5000 mAh",
  "300-500": "300–500 mAh",
  amoled: "AMOLED",
  oled: "OLED",
  ips: "IPS",
  lcd: "LCD",
  retina: "Retina",
  ip68: "IP68",
  ip67: "IP67",
  ip66: "IP66",
  ip54: "IP54",
  "5atm": "5 ATM",
  "intel-i7": "Intel Core i7",
  "intel-i9": "Intel Core i9",
  "ryzen-7": "AMD Ryzen 7",
  "ryzen-9": "AMD Ryzen 9",
  "custom-amd": "Custom AMD",
  bionic: "Apple Bionic",
  m3: "Apple M3",
  snapdragon: "Snapdragon",
  dimensity: "Dimensity",
  exynos: "Exynos",
  tensor: "Google Tensor",
  tegra: "NVIDIA Tegra",
  "tp-link": "TP-Link",
  gb: "GB",
};

function facetLabel(value: string): string {
  if (FACET_LABELS[value]) return FACET_LABELS[value];
  if (/^\d+(gb|tb)$/.test(value)) {
    return value.replace(/(\d+)(gb|tb)/, (_, n, unit) => `${n}${unit.toUpperCase()}`);
  }
  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const KNOWN_GROUP_LABELS: Record<string, string> = {
  availability: "Availability",
  brand: "Brand",
  memory: "Built-in memory",
  screenDiagonal: "Screen diagonal (Inches)",
  screenType: "Screen type",
  chipset: "Chipset",
  batteryCapacity: "Battery capacity",
  protectionClass: "Protection class",
  color: "Color",
  size: "Size",
  material: "Material",
  weight: "Weight",
  category: "Category",
};

function groupLabelFor(groupId: string): string {
  if (KNOWN_GROUP_LABELS[groupId]) return KNOWN_GROUP_LABELS[groupId];
  return groupId
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
}

function parseMemory(id: string): { unit: "gb" | "tb"; num: number } | null {
  const match = id.toLowerCase().match(/^(\d+(?:\.\d+)?)\s*(gb|tb)$/);
  if (!match) return null;
  return {
    num: parseFloat(match[1]),
    unit: match[2] as "gb" | "tb",
  };
}

function compareMemory(a: string, b: string): number {
  const memA = parseMemory(a);
  const memB = parseMemory(b);
  if (memA && memB) {
    // First all GB in ascending numeric order, then all TB in ascending numeric order
    if (memA.unit !== memB.unit) {
      return memA.unit === "gb" ? -1 : 1;
    }
    return memA.num - memB.num;
  }
  if (memA) return -1;
  if (memB) return 1;
  return a.localeCompare(b);
}

const CHIPSET_SORT_ORDER: Record<string, number> = {
  // Apple Ecosystem
  bionic: 10,
  m3: 20,
  // Mobile Flagship & Performance
  snapdragon: 30,
  tensor: 40,
  dimensity: 50,
  exynos: 60,
  // PC & Laptop High Performance
  "intel-i9": 70,
  "intel-i7": 80,
  "ryzen-9": 90,
  "ryzen-7": 100,
  // Console & Handheld
  "custom-amd": 110,
  tegra: 120,
};

const SCREEN_DIAGONAL_ORDER: Record<string, number> = {
  "6.0-6.4": 10,
  "6-0-6-4": 10,
  "6.5-6.9": 20,
  "6-5-6-9": 20,
  "7.0-plus": 30,
  "7-0-plus": 30,
};

const BATTERY_ORDER: Record<string, number> = {
  "300-500": 10,
  "3000-4000": 20,
  "4000-5000": 30,
  "5000-plus": 40,
};

const PROTECTION_ORDER: Record<string, number> = {
  "5atm": 10,
  ip54: 20,
  ip66: 30,
  ip67: 40,
  ip68: 50,
};

function compareOptions(groupId: string, a: string, b: string): number {
  if (groupId === "memory") {
    return compareMemory(a, b);
  }
  if (groupId === "chipset") {
    const orderA = CHIPSET_SORT_ORDER[a] ?? 999;
    const orderB = CHIPSET_SORT_ORDER[b] ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    return facetLabel(a).localeCompare(facetLabel(b));
  }
  if (groupId === "screenDiagonal") {
    const orderA = SCREEN_DIAGONAL_ORDER[a] ?? 999;
    const orderB = SCREEN_DIAGONAL_ORDER[b] ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    return a.localeCompare(b);
  }
  if (groupId === "batteryCapacity") {
    const orderA = BATTERY_ORDER[a] ?? 999;
    const orderB = BATTERY_ORDER[b] ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    return a.localeCompare(b);
  }
  if (groupId === "protectionClass") {
    const orderA = PROTECTION_ORDER[a] ?? 999;
    const orderB = PROTECTION_ORDER[b] ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    return a.localeCompare(b);
  }
  return facetLabel(a).localeCompare(facetLabel(b));
}

/** Which product field supplies each facet group's values. */
function facetValuesFor(product: CatalogProduct, groupId: ArrayGroupId): string[] {
  switch (groupId) {
    case "availability":
      return product.availability ? [product.availability] : [];
    case "brand":
      return product.brand ? [toFacetId(product.brand)] : [];
    case "category":
      return product.category ? [product.category] : [];
    default:
      const attr = product.attributes?.[groupId];
      return attr ? [toFacetId(attr)] : [];
  }
}

function buildOptions(products: CatalogProduct[], groupId: ArrayGroupId): FilterOption[] {
  const values = new Set<string>();
  for (const product of products) {
    for (const value of facetValuesFor(product, groupId)) values.add(value);
  }
  const ids = [...values].sort((a, b) => compareOptions(groupId, a, b));
  const counts = countFacet(products, ids);
  return ids
    .map((id) => ({ id, label: facetLabel(id), count: counts[id] }))
    .filter((option) => (option.count ?? 0) > 0);
}

const PREFERRED_GROUP_ORDER: string[] = [
  "availability",
  "brand",
  "memory",
  "screenDiagonal",
  "screenType",
  "chipset",
  "batteryCapacity",
  "protectionClass",
];

/**
 * Facets for the products actually in scope, so counts are truthful and empty
 * groups disappear rather than offering dead options. Dynamically discovers
 * whatever attributes exist in the products, allowing clients to have arbitrary catalogs.
 */
export function buildFilterGroups(products: CatalogProduct[]): FilterGroup[] {
  if (!products.length) return [];

  const validPrices = products
    .map((product) => product.price)
    .filter((price): price is number => typeof price === "number" && !Number.isNaN(price) && price >= 0);

  const minPrice = validPrices.length ? Math.floor(Math.min(...validPrices)) : 0;
  const maxPrice = validPrices.length ? Math.ceil(Math.max(...validPrices)) : 0;

  const groups: FilterGroup[] = [];
  if (maxPrice > minPrice) {
    groups.push({ id: "price", label: "Price", kind: "range", minPrice, maxPrice });
  }

  // Discover all attribute keys present on the products in scope
  const presentKeys = new Set<string>();
  if (products.some((p) => p.availability)) presentKeys.add("availability");
  if (products.some((p) => p.brand)) presentKeys.add("brand");
  for (const product of products) {
    if (product.attributes) {
      for (const key of Object.keys(product.attributes)) {
        if (product.attributes[key]) presentKeys.add(key);
      }
    }
  }

  // Sort groups: preferred order first, then any custom client keys alphabetically
  const sortedKeys = Array.from(presentKeys).sort((a, b) => {
    const indexA = PREFERRED_GROUP_ORDER.indexOf(a);
    const indexB = PREFERRED_GROUP_ORDER.indexOf(b);
    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return a.localeCompare(b);
  });

  for (const key of sortedKeys) {
    const options = buildOptions(products, key);
    // A single-value facet filters nothing (e.g. if all products share 1 brand or 1 attribute)
    if (options.length < 2) continue;

    // Searchable if there are many options
    const isSearchable = options.length > 5;
    // Collapse secondary attributes by default to keep the sidebar tidy
    const isCollapsed = key !== "availability" && key !== "brand" && key !== "memory";

    groups.push({
      id: key,
      label: groupLabelFor(key),
      kind: isSearchable ? "search-checkbox" : "checkbox",
      options,
      collapsedByDefault: isCollapsed,
    });
  }

  return groups;
}

export const FILTER_GROUPS: FilterGroup[] = buildFilterGroups(ALL_PRODUCTS);

/** Curated rails are badge-driven, with a rating/recency fallback. */
function matchesSlug(product: CatalogProduct, slug: string): boolean {
  if (!slug || slug === "all" || slug === "products") return true;

  if (slug === "best-selling") {
    return product.badges.includes("best-selling") || product.reviewCount >= 200;
  }
  if (slug === "new-arrivals") {
    return (
      product.badges.includes("new-arrival") ||
      (product.createdAt ?? "") >= `${new Date().getFullYear()}-01-01`
    );
  }
  if (slug === "deals") return product.badges.includes("deal");
  if (slug === "featured") return product.badges.includes("featured");

  return product.category === slug || toFacetId(product.brand) === slug;
}

const RESERVED_SCALAR_KEYS = new Set(["search", "minPrice", "maxPrice", "sort", "page"]);

function matchesFilters(
  product: CatalogProduct,
  filters: CategoryListingFilters,
  slug: string
): boolean {
  if (!matchesSlug(product, slug)) return false;
  if (filters.minPrice !== undefined && product.price < filters.minPrice) return false;
  if (filters.maxPrice !== undefined && product.price > filters.maxPrice) return false;

  for (const [key, selected] of Object.entries(filters)) {
    if (RESERVED_SCALAR_KEYS.has(key)) continue;
    if (!Array.isArray(selected) || selected.length === 0) continue;
    const values = facetValuesFor(product, key);
    const normalizedSelected = selected.map((s) => s.toLowerCase());
    const matched = values.some((val) => {
      const lower = val.toLowerCase();
      const hyphenated = lower.replace(/\./g, "-");
      return (
        normalizedSelected.includes(lower) ||
        normalizedSelected.includes(hyphenated) ||
        normalizedSelected.some((s) => s.replace(/\./g, "-") === hyphenated)
      );
    });
    if (!matched) return false;
  }

  return true;
}

function sortProducts(products: CatalogProduct[], sortId: string): CatalogProduct[] {
  const copy = [...products];
  switch (sortId) {
    case "price_desc":
      return copy.sort((a, b) => b.price - a.price);
    case "rating_desc":
      return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "reviews_desc":
      return copy.sort((a, b) => b.reviewCount - a.reviewCount);
    case "newest":
      return copy.sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
    default:
      return copy.sort((a, b) => a.price - b.price);
  }
}

function labelForSlug(slug: string, chip?: CategoryChip): string {
  const special: Record<string, string> = {
    all: "All Products",
    "best-selling": "Best Selling Products",
    "new-arrivals": "New Arrivals",
    deals: "Deals",
    featured: "Featured",
  };
  return special[slug] ?? chip?.label ?? facetLabel(slug);
}

/** Chips describing what is currently narrowing the results, for the applied-filters bar. */
function buildAppliedFilters(
  filters: CategoryListingFilters,
  groups: FilterGroup[]
): AppliedFilter[] {
  const applied: AppliedFilter[] = [];

  if (filters.search) {
    applied.push({ id: "search", label: `Search: “${filters.search}”` });
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const priceGroup = groups.find((group) => group.id === "price");
    const from = filters.minPrice ?? priceGroup?.minPrice ?? 0;
    const to = filters.maxPrice ?? priceGroup?.maxPrice ?? 0;
    applied.push({
      id: "price",
      label: `${formatMoney(from, { decimals: false })} - ${formatMoney(to, { decimals: false })}`,
    });
  }

  for (const [key, values] of Object.entries(filters)) {
    if (RESERVED_SCALAR_KEYS.has(key)) continue;
    if (!Array.isArray(values) || values.length === 0) continue;
    const group = groups.find((candidate) => candidate.id === key);
    for (const value of values) {
      const option = group?.options?.find((candidate) => candidate.id === value);
      applied.push({
        id: `${key}:${value}`,
        label: option ? `${group?.label ?? groupLabelFor(key)}: ${option.label}` : facetLabel(value),
      });
    }
  }

  return applied;
}

export function buildCategoryListingMock(
  slug: string,
  filters: CategoryListingFilters,
  catalog: CatalogProduct[] = ALL_PRODUCTS
): CategoryListingData {
  const activeChip = CATEGORY_CHIPS.find((chip) => chip.slug === slug);

  // Facets describe the category before user filters, so options never vanish
  // the moment one is selected.
  const inCategory = catalog.filter((product) => matchesSlug(product, slug));
  const scoped = filters.search ? searchProducts(inCategory, filters.search) : inCategory;
  const filterGroups = buildFilterGroups(scoped.length ? scoped : inCategory);

  const filtered = scoped.filter((product) => matchesFilters(product, filters, slug));
  const activeSortId = filters.sort ?? SORT_OPTIONS[0].id;
  const sorted = sortProducts(filtered, activeSortId);

  const pageSize = DEFAULT_PAGE_SIZE;
  const totalResults = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / pageSize));
  const currentPage = Math.min(Math.max(1, filters.page ?? 1), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    slug,
    breadcrumb: [
      { label: "Home", href: routes.home, icon: "home" },
      { label: labelForSlug(slug, activeChip), href: routes.category(slug) },
    ],
    categoryChips: CATEGORY_CHIPS,
    activeCategoryChipId: activeChip?.id,
    filterGroups,
    appliedFilters: buildAppliedFilters(filters, filterGroups),
    sortOptions: SORT_OPTIONS,
    activeSortId,
    products: sorted.slice(start, start + pageSize),
    totalResults,
    pageSize,
    currentPage,
    totalPages,
  };
}

/** Shared helpers for the other mock modules, so no rail hardcodes a product list. */
export function productsByBadge(badge: string, limit: number): Product[] {
  return ALL_PRODUCTS.filter((product) => product.badges.includes(badge as never)).slice(0, limit);
}

export function productsByCategory(category: string, limit: number): Product[] {
  return ALL_PRODUCTS.filter((product) => product.category === category).slice(0, limit);
}

export function findProduct(slug: string): CatalogProduct | undefined {
  const needle = slug.toLowerCase();
  return ALL_PRODUCTS.find(
    (product) => product.slug.toLowerCase() === needle || product.id.toLowerCase() === needle
  );
}

export function relatedProducts(product: CatalogProduct, limit: number): Product[] {
  return ALL_PRODUCTS.filter(
    (candidate) => candidate.category === product.category && candidate.id !== product.id
  ).slice(0, limit);
}
