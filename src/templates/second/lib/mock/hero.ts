import type { HeroData } from "@/templates/second/types/hero";
import { AVAILABLE_CATEGORIES } from "./categories";

export const HERO_DATA: HeroData = {
  categories: AVAILABLE_CATEGORIES.map((c) => ({
    label: c.title,
    href: c.href,
  })),
  promo: {
    title: "iPhone 17 PRO MAX",
    ctaLabel: "Shop Now",
    ctaHref: "/category/phones",
    imageSrc: "/second/images/image 190.png",
    imageAlt: "iPhone 17 Pro Max promotional banner",
    slides: [
      {
        id: "slide-1",
        title: "iPhone 17 PRO MAX - Cosmic Orange",
        imageSrc: "/second/images/image 190.png",
        imageAlt: "iPhone 17 Pro Max in Cosmic Orange",
        ctaHref: "/category/phones",
        headingLine1: "Up to 10%",
        headingLine2: "off Voucher",
        ctaLabel: "Shop Now",
      },
      {
        id: "slide-2",
        title: "iPhone 17 PRO MAX - Natural Titanium",
        imageSrc: "/second/images/hero-banner-silver.png",
        imageAlt: "iPhone 17 Pro Max in Natural Titanium",
        ctaHref: "/category/phones",
        headingLine1: "Up to 15%",
        headingLine2: "off Voucher",
        ctaLabel: "Shop Now",
      },
      {
        id: "slide-3",
        title: "iPhone 17 PRO MAX - Titanium Blue",
        imageSrc: "/second/images/hero-banner-blue.png",
        imageAlt: "iPhone 17 Pro Max in Titanium Blue",
        ctaHref: "/category/phones",
        headingLine1: "Up to 20%",
        headingLine2: "off Voucher",
        ctaLabel: "Shop Now",
      },
    ],
  },
};
