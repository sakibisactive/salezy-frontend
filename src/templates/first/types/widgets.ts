export interface WidgetCta {
  label: string;
  href: string;
}

export interface WidgetImage {
  src: string;

  alt: string;
  width: number;
  height: number;
}

export interface HeroPromo {
  id: string;

  caption: string;
  title: string;
  description: string;
  cta: WidgetCta;
  image: WidgetImage;

  /** Numeric amount so it can be formatted for any locale and currency. */
  price: number;
  /** Optional per-widget currency override; defaults to the site currency. */
  currency?: string;
  /** Optional qualifier rendered before the amount, e.g. "From". */
  pricePrefix?: string;

  slides: HeroPromoSlide[];
}

export interface HeroPromoSlide {
  id: string;
  active: boolean;
}

export interface HeroDeal {
  id: string;

  label: string;
  title: string;

  badge: string;
  cta: WidgetCta;
  image: WidgetImage;
}

export interface HeroProduct {
  id: string;
  title: string;

  price: number;
  currency?: string;
  pricePrefix?: string;
  cta: WidgetCta;
  image: WidgetImage;
}

export interface HeroWidgetsContent {
  promo: HeroPromo;
  deal: HeroDeal;
  product: HeroProduct;
}
