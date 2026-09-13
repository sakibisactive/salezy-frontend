import type { HeaderData, NavLink } from "@/templates/second/types/nav";
import { AVAILABLE_CATEGORIES } from "@/templates/second/lib/mock/categories";
import { routes } from "@/config/routes";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: routes.home },
  { label: "About", href: routes.about },
  { label: "Contact Us", href: routes.contact },
  { label: "Blog", href: routes.blog },
];

export const HEADER_DATA: HeaderData = {
  navLinks: NAV_LINKS,
  quickCategories: AVAILABLE_CATEGORIES.map((category) => ({
    label: category.title,
    href: category.href,
  })),
  searchPlaceholder: "What are you looking for?",
  searchOverlayPlaceholder: "Search products, brands, or categories...",
  accountHref: routes.account,
  cartHref: routes.cart,
  wishlistHref: routes.accountTab("wishlist"),
};
