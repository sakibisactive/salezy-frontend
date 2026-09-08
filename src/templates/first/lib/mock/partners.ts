import type { BrandPartnersContent, Partner, PartnerLogo } from '@/templates/first/types';

const PARTNER_LOGO: PartnerLogo = {
  src: "/first/images/partners/anker.png",
  width: 766,
  height: 400,
};

const partners: Partner[] = [
  { id: "anker", name: "Anker", href: "/brands/anker", logo: PARTNER_LOGO },
  { id: "samsung", name: "Samsung", href: "/brands/samsung", logo: PARTNER_LOGO },
  { id: "apple", name: "Apple", href: "/brands/apple", logo: PARTNER_LOGO },
  { id: "sony", name: "Sony", href: "/brands/sony", logo: PARTNER_LOGO },
  { id: "xiaomi", name: "Xiaomi", href: "/brands/xiaomi", logo: PARTNER_LOGO },
  { id: "jbl", name: "JBL", href: "/brands/jbl", logo: PARTNER_LOGO },
  { id: "logitech", name: "Logitech", href: "/brands/logitech", logo: PARTNER_LOGO },
  { id: "asus", name: "Asus", href: "/brands/asus", logo: PARTNER_LOGO },
  { id: "canon", name: "Canon", href: "/brands/canon", logo: PARTNER_LOGO },
  { id: "dell", name: "Dell", href: "/brands/dell", logo: PARTNER_LOGO },
  { id: "hp", name: "HP", href: "/brands/hp", logo: PARTNER_LOGO },
  { id: "lenovo", name: "Lenovo", href: "/brands/lenovo", logo: PARTNER_LOGO },
];

export const mockBrandPartners: BrandPartnersContent = {
  partners,
  viewAllHref: "/brands",
};
