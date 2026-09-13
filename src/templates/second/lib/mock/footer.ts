import type { FooterData } from "@/templates/second/types/footer";
import { AVAILABLE_CATEGORIES } from "./categories";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";

export const FOOTER_DATA: FooterData = {
  description: `${siteConfig.name} is your trusted destination for laptops, gaming gear, smart devices, accessories, and everyday tech essentials. We bring genuine products, competitive prices, secure shopping.`,
  newsletterHeading: "Subscribe to Newsletter",
  newsletterPlaceholder: "Your Email",
  linkColumns: [
    {
      heading: "Home",
      links: [
        { label: "Why Us", href: `${routes.home}#why-us` },
        { label: "About Us", href: routes.about },
        { label: "Testimonials", href: `${routes.home}#reviews` },
        { label: "FAQ's", href: `${routes.home}#faq` },
      ],
    },
    {
      heading: "Products",
      links: AVAILABLE_CATEGORIES.slice(0, 5).map((category) => ({
        label: category.title,
        href: category.href,
      })),
    },
  ],
  socialLinks: [
    { platform: "facebook", href: "https://facebook.com" },
    { platform: "x", href: "https://x.com" },
    { platform: "youtube", href: "https://youtube.com" },
    { platform: "whatsapp", href: "https://whatsapp.com" },
  ],
  copyright: `© ${new Date().getFullYear()} ${siteConfig.name}. All rights reserved.`,
  legalLinks: [
    { label: "Terms & Conditions", href: routes.terms },
    { label: "Privacy Policy", href: routes.privacy },
  ],
};
