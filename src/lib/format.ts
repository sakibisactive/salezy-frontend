import { siteConfig } from "@/config/site";

export interface MoneyOptions {
  currency?: string;
  locale?: string;
  decimals?: boolean;
}

export function formatMoney(value: number, options: MoneyOptions = {}): string {
  const {
    currency = siteConfig.currency,
    locale = siteConfig.locale,
    decimals = true,
  } = options;

  const fractionDigits = decimals ? 2 : 0;

  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(fractionDigits)}`;
  }
}

export function currencySymbol(
  currency: string = siteConfig.currency,
  locale: string = siteConfig.locale
): string {
  try {
    return (
      new Intl.NumberFormat(locale, { style: "currency", currency })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value ?? currency
    );
  } catch {
    return currency;
  }
}

export function formatNumber(value: number, locale: string = siteConfig.locale): string {
  try {
    return new Intl.NumberFormat(locale).format(value);
  } catch {
    return String(value);
  }
}

export function formatCompact(value: number, locale: string = siteConfig.locale): string {
  try {
    return new Intl.NumberFormat(locale, { notation: "compact" }).format(value);
  } catch {
    return String(value);
  }
}

export function formatDate(
  value: string | number | Date,
  options: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "numeric" },
  locale: string = siteConfig.locale
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  try {
    return new Intl.DateTimeFormat(locale, options).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function formatPercent(value: number, locale: string = siteConfig.locale): string {
  try {
    return new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(
      value / 100
    );
  } catch {
    return `${Math.round(value)}%`;
  }
}

export function discountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
