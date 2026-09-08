export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export type NavActionKind = "favorites" | "cart" | "account";

export interface NavAction {
  id: string;
  kind: NavActionKind;

  label: string;
  href: string;
}

export type SubNavIconKey =
  | "phones"
  | "computers"
  | "smart-watches"
  | "gaming"
  | "cameras"
  | "headphones";

export interface SubNavCategory {
  id: string;
  label: string;
  href: string;
  icon: SubNavIconKey;
}
