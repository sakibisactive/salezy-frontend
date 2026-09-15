export interface Partner {
  id: string;
  name: string;
  logoSrc: string;
  href?: string;
}

export interface PartnersData {
  badge?: string;
  heading: string;
  ctaLabel?: string;
  ctaHref?: string;
  partners: Partner[];
}
