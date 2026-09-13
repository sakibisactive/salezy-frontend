/**
 * Global, env-driven site configuration.
 *
 * Every value here is overridable from the environment today and from the
 * backend `/site-config` endpoint tomorrow (see `lib/api/siteConfig.ts`).
 * No component should ever hardcode a brand name, currency, or locale.
 */

export type TemplateId = "first" | "second";

export interface SiteConfig {
  /** Which template the app renders. Drives every route, not just `/`. */
  template: TemplateId;
  name: string;
  tagline: string;
  description: string;
  url: string;
  /** ISO-4217 code. Drives all money formatting. */
  currency: string;
  /** BCP-47 tag. Drives money, date and number formatting. */
  locale: string;
  supportEmail: string;
  supportPhone: string;
  /** Dynamic brand logo/icon URL (used for browser tab and brand headers). Defaults to white icon. */
  logoIcon: string;
  /** Light/white variant of the logo icon. */
  logoIconLight: string;
}

function envTemplate(): TemplateId {
  const raw = (process.env.ACTIVE_TEMPLATE ?? process.env.NEXT_PUBLIC_ACTIVE_TEMPLATE ?? "").trim();
  return raw === "first" ? "first" : "second";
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

/** Page-title helper so no page has to interpolate the brand name by hand. */
export function pageTitle(title: string): string {
  return title ? `${title} | ${siteConfig.name}` : siteConfig.name;
}
