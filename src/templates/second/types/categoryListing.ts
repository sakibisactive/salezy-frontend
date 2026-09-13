import type { Product } from "@/templates/second/types/product";

export interface CategoryBreadcrumbItem {
  label: string;
  href: string;
  icon?: "home";
}

export interface CategoryChip {
  id: string;
  slug: string;
  label: string;
  icon: string;
}

export type FilterInputKind = "range" | "checkbox" | "search-checkbox" | "static";

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

export interface FilterGroup {
  id: string;
  label: string;
  kind: FilterInputKind;
  options?: FilterOption[];
  minPrice?: number;
  maxPrice?: number;
  collapsedByDefault?: boolean;
}

export interface AppliedFilter {
  id: string;
  label: string;
}

export interface SortOption {
  id: string;
  label: string;
}

export interface CategoryListingFilters {
  /** Free-text query from the header search bar. */
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  availability?: string[];
  screenDiagonal?: string[];
  brand?: string[];
  memory?: string[];
  screenType?: string[];
  chipset?: string[];
  batteryCapacity?: string[];
  protectionClass?: string[];
  sort?: string;
  page?: number;
  /** Allows any dynamic client-specific filter facet key. */
  [key: string]: string | number | string[] | undefined;
}

export interface CategoryListingData {
  slug: string;
  breadcrumb: CategoryBreadcrumbItem[];
  categoryChips: CategoryChip[];
  activeCategoryChipId?: string;
  filterGroups: FilterGroup[];
  appliedFilters: AppliedFilter[];
  sortOptions: SortOption[];
  activeSortId: string;
  products: Product[];
  totalResults: number;
  pageSize: number;
  currentPage: number;
  totalPages: number;
}
