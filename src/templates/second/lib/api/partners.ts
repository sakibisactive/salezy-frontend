import { resource } from "@/lib/api/resource";
import type { PartnersData } from "@/templates/second/types/partners";
import { PARTNERS_DATA } from "@/templates/second/lib/mock/partners";

export async function getPartnersData(): Promise<PartnersData> {
  return resource<PartnersData>("/sections/partners", PARTNERS_DATA, {
    validate: (data) => Array.isArray(data.partners),
  });
}
