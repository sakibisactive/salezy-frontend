export type TemplateId = "first" | "second" | (string & {});

export interface SiteConfig {
  template: TemplateId;
  name: string;
  tagline: string;
  description: string;
  url: string;
  currency: string;
  locale: string;
  supportEmail: string;
  supportPhone: string;
  logoIcon: string;
  logoIconLight: string;
}

function envTemplate(): TemplateId {
  const raw = (process.env.ACTIVE_TEMPLATE ?? process.env.NEXT_PUBLIC_ACTIVE_TEMPLATE ?? "").trim();
  return raw || "second";
}

export const siteConfig: SiteConfig = {
  template: envTemplate(),
  name: process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "Salezy",
  tagline:
    process.env.NEXT_PUBLIC_SITE_TAGLINE?.trim() || "Electronics & Tech Essentials",
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION?.trim() ||
    "Your one-stop destination for cutting-edge electronics, smart devices, and high-performance tech essentials.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  currency: process.env.NEXT_PUBLIC_CURRENCY?.trim() || "USD",
  locale: process.env.NEXT_PUBLIC_LOCALE?.trim() || "en-US",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "support@salezy.com",
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim() || "+1 (555) 013-8800",
  logoIcon:
    process.env.NEXT_PUBLIC_SITE_ICON?.trim() ||
    process.env.NEXT_PUBLIC_SITE_LOGO?.trim() ||
    "/icons/logo-white.svg",
  logoIconLight:
    process.env.NEXT_PUBLIC_SITE_ICON_LIGHT?.trim() ||
    "/icons/logo-mark-white.svg",
};

export function pageTitle(title: string): string {
  return title ? `${title} | ${siteConfig.name}` : siteConfig.name;
}
