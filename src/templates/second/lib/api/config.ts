const rawUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ?? "";

// If the configured URL is empty or points to a non-existent placeholder domain (e.g. api.salezy.com),
// treat it as unset so the application operates seamlessly on mock data without failing DNS lookups.
const isPlaceholderDomain =
  !rawUrl ||
  rawUrl.includes("api.salezy.com") ||
  rawUrl.includes("example.com") ||
  rawUrl === "https://" ||
  rawUrl === "http://";

export const API_BASE_URL = isPlaceholderDomain ? "" : rawUrl;

export function apiUrl(path: string): string {
  if (!API_BASE_URL) return path.startsWith("/") ? path : `/${path}`;
  const base = API_BASE_URL.replace(/\/$/, "");
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${base}${suffix}`;
}
