import type { FooterData } from "@/templates/second/types/footer";
import { AVAILABLE_CATEGORIES } from "./categories";

export const FOOTER_DATA: FooterData = {
  description:
    "Salezy is your trusted destination for laptops, gaming gear, smart devices, accessories, and everyday tech essentials. We bring genuine products, competitive prices, secure shopping.",
  newsletterHeading: "Subscribe to Newsletter",
  newsletterPlaceholder: "Your Email",
  linkColumns: [
    {
      heading: "Home",
      links: [
        { label: "Why Us", href: "/#why-us" },
        { label: "About Us", href: "/about" },
        { label: "Testimonials", href: "/#reviews" },
        { label: "FAQ's", href: "/faq" },
      ],
    },
    {
      heading: "Products",
      links: AVAILABLE_CATEGORIES.slice(0, 5).map((cat) => ({
        label: cat.title,
        href: cat.href,
      })),
    },
  ],
  socialLinks: [
    { platform: "facebook", href: "https://facebook.com" },
    { platform: "x", href: "https://x.com" },
    { platform: "youtube", href: "https://youtube.com" },
    { platform: "whatsapp", href: "https://whatsapp.com" },
  ],
  copyright: "© 2026 salezy All rights reserved.",
  legalLinks: [
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
};
