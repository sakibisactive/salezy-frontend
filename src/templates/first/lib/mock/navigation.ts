import type { NavAction, NavLink, SubNavCategory } from '@/templates/first/types';

export const mockPrimaryNavLinks: NavLink[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact Us", href: "/contact" },
  { id: "blog", label: "Blog", href: "/blog" },
];

export const mockNavActions: NavAction[] = [
  { id: "favorites", kind: "favorites", label: "Favorites", href: "/favorites" },
  { id: "cart", kind: "cart", label: "Cart", href: "/cart" },
  { id: "account", kind: "account", label: "Account", href: "/account" },
];

export const mockSubNavCategories: SubNavCategory[] = [
  { id: "phones", label: "Phones", href: "/category/phones", icon: "phones" },
  { id: "computers", label: "Computers", href: "/category/computers", icon: "computers" },
  { id: "smart-watches", label: "Smart Watches", href: "/category/smart-watches", icon: "smart-watches" },
  { id: "cameras", label: "Cameras", href: "/category/cameras", icon: "cameras" },
  { id: "headphones", label: "Headphones", href: "/category/headphones", icon: "headphones" },
  { id: "gaming", label: "Gaming", href: "/category/gaming", icon: "gaming" },
];
