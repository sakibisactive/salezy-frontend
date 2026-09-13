import type { ComponentType, ReactNode } from "react";
import { siteConfig, type TemplateId } from "@/config/site";

import FirstLayout from "@/templates/first/layout";
import FirstHomePage from "@/templates/first/pages/HomePage";

import SecondLayout from "@/templates/second/layout";
import SecondHomePage from "@/templates/second/pages/HomePage";

/**
 * Template registry.
 *
 * Routes render through this module instead of importing a template directly,
 * so `ACTIVE_TEMPLATE` governs every route rather than just `/`.
 *
 * A template only owns the pages it actually implements. Pages it does not
 * implement are served by the fallback template *together with that
 * template\'s layout* — dropping one template\'s page into another\'s shell
 * produces broken chrome (a missing header, mismatched spacing), so layout and
 * page always travel together.
 */

export type PageKey =
  | "home" | "about" | "contact" | "cart" | "checkout" | "payment"
  | "paymentSuccess" | "paymentFailed" | "account" | "signIn" | "signUp"
  | "privacy" | "terms" | "category" | "product" | "notFound";

type LayoutComponent = ComponentType<{ children: ReactNode }>;

interface TemplateEntry {
  layout: LayoutComponent;
  /** Page keys this template implements itself. */
  implemented: readonly PageKey[];
  /** Components for pages that take no route props. */
  pages: Partial<Record<PageKey, ComponentType<Record<string, never>>>>;
}

/** The template every route falls back to; it implements the full page set. */
export const FALLBACK_TEMPLATE: TemplateId = "second";

const templates: Record<TemplateId, TemplateEntry> = {
  first: {
    layout: FirstLayout,
    // `first` is currently a home-page-only template.
    implemented: ["home"],
    pages: { home: FirstHomePage },
  },
  second: {
    layout: SecondLayout,
    implemented: [
      "home", "about", "contact", "cart", "checkout", "payment",
      "paymentSuccess", "paymentFailed", "account", "signIn", "signUp",
      "privacy", "terms", "category", "product", "notFound",
    ],
    pages: { home: SecondHomePage },
  },
};

export function activeTemplate(): TemplateId {
  return siteConfig.template;
}

/**
 * Which template actually serves a page: the active one when it implements
 * the page, otherwise the fallback.
 */
export function templateFor(key: PageKey, template: TemplateId = activeTemplate()): TemplateId {
  return templates[template]?.implemented.includes(key) ? template : FALLBACK_TEMPLATE;
}

export function getLayout(template: TemplateId): LayoutComponent {
  return templates[template]?.layout ?? templates[FALLBACK_TEMPLATE].layout;
}

/**
 * Wrap a route\'s content in the layout of whichever template owns that page,
 * so an unimplemented page keeps its own template\'s shell.
 */
export function withLayout(children: ReactNode, key: PageKey) {
  const Layout = getLayout(templateFor(key));
  return <Layout>{children}</Layout>;
}

/** Resolve a registered page component for the active template. */
export function resolvePage(key: PageKey) {
  return templates[templateFor(key)].pages[key];
}
