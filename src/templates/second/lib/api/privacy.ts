import { apiUrl, API_BASE_URL } from "@/templates/second/lib/api/config";
import { mockPrivacyData } from "@/templates/second/lib/mock/privacy";
import type { PrivacyPageData } from "@/templates/second/types/privacy";

/**
 * Fetches data for the Privacy Policy Page.
 */
export async function getPrivacyPageData(): Promise<PrivacyPageData> {
  if (API_BASE_URL) {
    try {
      const res = await fetch(apiUrl("/privacy"), {
        next: { revalidate: 60 },
      });
      if (res.ok) {
        return (await res.json()) as PrivacyPageData;
      }
    } catch {
      // Fallback to local mock data
    }
  }

  return { ...mockPrivacyData };
}
