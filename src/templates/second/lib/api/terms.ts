import { resource } from "@/lib/api/resource";
import { mockTermsData } from "@/templates/second/lib/mock/terms";
import type { TermsPageData } from "@/templates/second/types/terms";

export async function getTermsPageData(): Promise<TermsPageData> {
  return resource<TermsPageData>("/terms", mockTermsData, {
    validate: (data) => Array.isArray(data.sections),
  });
}
