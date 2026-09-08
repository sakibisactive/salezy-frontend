import { apiUrl, API_BASE_URL } from "@/templates/second/lib/api/config";
import { mockTermsData } from "@/templates/second/lib/mock/terms";
import type { TermsPageData } from "@/templates/second/types/terms";

/**
 * Fetches data for the Terms & Conditions Page.
 */
export async function getTermsPageData(): Promise<TermsPageData> {
  if (API_BASE_URL) {
    try {
      const res = await fetch(apiUrl("/terms"), {
        next: { revalidate: 60 },
      });
      if (res.ok) {
        return (await res.json()) as TermsPageData;
      }
    } catch {
      // Fallback to local mock data
    }
  }

  return { ...mockTermsData };
}
