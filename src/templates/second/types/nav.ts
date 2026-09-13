export interface NavLink {
  label: string;
  href: string;
  /** Marks an external destination so the UI can render it as a plain anchor. */
  external?: boolean;
}

export interface HeaderData {
  /** Primary navigation links. */
  navLinks: NavLink[];
  /** Categories offered as quick suggestions in the search overlay. */
  quickCategories: NavLink[];
  searchPlaceholder: string;
  /** Placeholder shown inside the expanded search overlay. */
  searchOverlayPlaceholder: string;
  accountHref: string;
  cartHref: string;
  wishlistHref: string;
}
