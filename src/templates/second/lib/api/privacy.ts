import { resource } from "@/lib/api/resource";
import { mockPrivacyData } from "@/templates/second/lib/mock/privacy";
import type { PrivacyPageData } from "@/templates/second/types/privacy";

export async function getPrivacyPageData(): Promise<PrivacyPageData> {
  return resource<PrivacyPageData>("/privacy", mockPrivacyData, {
    validate: (data) => Array.isArray(data.sections),
  });
}
