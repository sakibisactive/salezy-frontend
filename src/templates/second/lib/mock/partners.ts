import type { Partner, PartnersData } from "@/templates/second/types/partners";

export const PARTNERS: Partner[] = [
  { id: "apple", name: "Apple", logoSrc: "/second/images/partners/partner-01.svg" },
  { id: "samsung", name: "Samsung", logoSrc: "/second/images/partners/partner-02.svg" },
  { id: "sony", name: "Sony", logoSrc: "/second/images/partners/partner-03.svg" },
  { id: "asus", name: "Asus", logoSrc: "/second/images/partners/partner-04.svg" },
  { id: "dell", name: "Dell", logoSrc: "/second/images/partners/partner-05.svg" },
  { id: "logitech", name: "Logitech", logoSrc: "/second/images/partners/partner-06.svg" },
  { id: "anker", name: "Anker", logoSrc: "/second/images/partners/partner-07.svg" },
  { id: "canon", name: "Canon", logoSrc: "/second/images/partners/partner-08.svg" },
  { id: "jbl", name: "JBL", logoSrc: "/second/images/partners/partner-09.svg" },
];

export const PARTNERS_DATA: PartnersData = {
  badge: "Save Up To 50% Off",
  heading: "Explore Top Brands With Us",
  partners: PARTNERS,
};
