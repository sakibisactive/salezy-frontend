import type { Partner, PartnersData } from "@/templates/second/types/partners";

/**
 * Brand partners.
 *
 * Add or remove an entry and the carousel, its looping and its spacing all
 * adapt — nothing downstream assumes a fixed count.
 */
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
  // No CTA: the brands page has not been designed yet, so the button is
  // omitted rather than pointed at an unrelated route. Supply `ctaLabel` and
  // `ctaHref` here (or from the backend) once that page exists.
  partners: PARTNERS,
};
