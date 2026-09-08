import { apiUrl, API_BASE_URL } from "@/templates/second/lib/api/config";
import { initialAboutPageData } from "@/templates/second/lib/mock/about";
import type { AboutPageData } from "@/templates/second/types/about";

/**
 * Fetches data for the About Page (Hero, What We Provide, Performance, Stats, Team).
 */
export async function getAboutPageData(): Promise<AboutPageData> {
  if (API_BASE_URL) {
    try {
      const res = await fetch(apiUrl("/about"), {
        next: { revalidate: 60 },
      });
      if (res.ok) {
        return (await res.json()) as AboutPageData;
      }
    } catch {
      // Backend offline / not configured, fallback to mock
    }
  }

  return { ...initialAboutPageData };
}
