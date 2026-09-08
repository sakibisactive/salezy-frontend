export interface FooterBrand {

  tagline: string;

  newsletterHeading: string;

  emailPlaceholder: string;

  subscribeLabel: string;
}

export interface FooterLink {
  id: string;
  label: string;
  href: string;
}

export interface FooterLinkColumn {
  id: string;
  title: string;
  links: FooterLink[];
}

export interface InstagramPost {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface InstagramFeed {

  title: string;

  posts: InstagramPost[];
}

export type SocialNetwork =
  | "facebook"
  | "twitter"
  | "instagram"
  | "linkedin"
  | "youtube";

export interface SocialLink {
  id: string;
  network: SocialNetwork;

  label: string;
  href: string;
}

export interface FooterLegalLink {
  id: string;
  label: string;
  href: string;
}

export interface FooterContent {
  brand: FooterBrand;
  columns: FooterLinkColumn[];
  instagram: InstagramFeed;

  copyrightNotice: string;

  rightsNotice: string;
  legalLinks: FooterLegalLink[];
  socialLinks: SocialLink[];
}
