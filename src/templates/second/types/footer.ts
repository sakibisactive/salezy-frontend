export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkColumn {
  heading: string;
  links: FooterLink[];
}

/** Known platforms; any string in the shared SocialIcon registry also works. */
export type SocialPlatform = "facebook" | "x" | "youtube" | "whatsapp" | "instagram" | "linkedin" | (string & {});

export interface FooterSocialLink {
  platform: SocialPlatform;
  href: string;
}

export interface FooterData {
  description: string;
  newsletterHeading: string;
  newsletterPlaceholder: string;
  linkColumns: FooterLinkColumn[];
  socialLinks: FooterSocialLink[];
  copyright: string;
  legalLinks: FooterLink[];
}
