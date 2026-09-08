export interface PartnerLogo {
  src: string;
  width: number;
  height: number;
}

export interface Partner {
  id: string;

  name: string;

  href: string;
  logo: PartnerLogo;
}

export interface BrandPartnersContent {
  partners: Partner[];

  viewAllHref: string;
}
