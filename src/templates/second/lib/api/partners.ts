import type { PartnersData } from "@/templates/second/types/partners";
import { PARTNERS_DATA } from "@/templates/second/lib/mock/partners";
export async function getPartnersData(): Promise<PartnersData> {
  return PARTNERS_DATA;
}
