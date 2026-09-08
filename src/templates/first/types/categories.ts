export type CategoryIconKey =
  | "phones"
  | "smart-watches"
  | "cameras"
  | "headphones"
  | "computers"
  | "gaming";

export interface Category {
  id: string;
  label: string;
  href: string;
  icon: CategoryIconKey;
}
