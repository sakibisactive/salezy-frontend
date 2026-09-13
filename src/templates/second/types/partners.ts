export interface Partner {
  id: string;
  name: string;
  /** Logo asset. Any URL the backend returns works — no icon component per brand. */
  logoSrc: string;
  /** Optional destination. Omit while no brand page exists. */
  href?: string;
}

export interface PartnersData {
  badge?: string;
  heading: string;
  /** CTA is optional — it renders only when both label and href are supplied. */
  ctaLabel?: string;
  ctaHref?: string;
  /** Drives the carousel. Any length; the carousel adapts to the count. */
  partners: Partner[];
}
