import type { ComponentType, ReactNode } from "react";
import { siteConfig, type TemplateId } from "@/config/site";

import FirstLayout from "@/templates/first/layout";
import FirstHomePage from "@/templates/first/pages/HomePage";

import SecondLayout from "@/templates/second/layout";
import SecondHomePage from "@/templates/second/pages/HomePage";

export type PageKey =
  | "home" | "about" | "contact" | "cart" | "checkout" | "payment"
  | "paymentSuccess" | "paymentFailed" | "account" | "signIn" | "signUp"
  | "privacy" | "terms" | "category" | "product" | "notFound";

type LayoutComponent = ComponentType<{ children: ReactNode }>;

interface TemplateEntry {
  layout: LayoutComponent;
  implemented: readonly PageKey[];
  pages: Partial<Record<PageKey, ComponentType<Record<string, never>>>>;
}

export const FALLBACK_TEMPLATE: TemplateId = "second";

const templates: Record<string, TemplateEntry> = {
  first: {
    layout: FirstLayout,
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

export function templateFor(key: PageKey, template: TemplateId = activeTemplate()): TemplateId {
  return templates[template]?.implemented.includes(key) ? template : FALLBACK_TEMPLATE;
}

export function getLayout(template: TemplateId): LayoutComponent {
  return templates[template]?.layout ?? templates[FALLBACK_TEMPLATE].layout;
}

export function withLayout(children: ReactNode, key: PageKey) {
  const Layout = getLayout(templateFor(key));
  return <Layout>{children}</Layout>;
}

export function resolvePage(key: PageKey) {
  const resolvedTemplate = templateFor(key);
  return templates[resolvedTemplate]?.pages[key] ?? templates[FALLBACK_TEMPLATE].pages[key];
}
