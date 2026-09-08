import type { NavLink } from "./nav";

export interface HeroSlide {
  id: string;
  title?: string;
  imageSrc: string;
  imageAlt: string;
  ctaHref: string;
  headingLine1?: string;
  headingLine2?: string;
  ctaLabel?: string;
}

export interface HeroPromo {
  title: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  slides?: HeroSlide[];
}

export interface HeroData {
  categories: NavLink[];
  promo: HeroPromo;
}
