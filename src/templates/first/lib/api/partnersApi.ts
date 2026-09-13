import { resource } from "@/lib/api/resource";
import { mockBrandPartners } from "@/templates/first/lib/mock/partners";
import type { BrandPartnersContent } from "@/templates/first/types";

export async function getBrandPartners(): Promise<BrandPartnersContent> {
  return resource<BrandPartnersContent>("/sections/partners", mockBrandPartners, {
    validate: (data) => Array.isArray(data.partners),
  });
}
