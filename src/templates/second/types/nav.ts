export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface HeaderData {
  navLinks: NavLink[];
  quickCategories: NavLink[];
  searchPlaceholder: string;
  searchOverlayPlaceholder: string;
  accountHref: string;
  cartHref: string;
  wishlistHref: string;
}
