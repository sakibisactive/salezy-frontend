export type FeaturedProductSize = "large" | "wide" | "small";

export interface FeaturedProduct {
  id: string;
  title: string;
  description: string;
  ctaLabel?: string;
  href: string;
  imageSrc: string;
  imageAlt?: string;
  size?: FeaturedProductSize;
}

export interface NewArrivalData {
  eyebrow: string;
  heading: string;
  actionLabel?: string;
  actionHref?: string;
  products: FeaturedProduct[];
}

export interface NewArrivalProps {
  data?: NewArrivalData;
  eyebrow?: string;
  heading?: string;
  actionLabel?: string;
  actionHref?: string;
  products?: FeaturedProduct[];
  className?: string;
}
