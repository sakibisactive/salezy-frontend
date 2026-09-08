import { resolveMock } from "@/templates/first/lib/api/client";
import { mockBrandPartners } from "@/templates/first/lib/mock/partners";
import type { BrandPartnersContent } from '@/templates/first/types';

export async function getBrandPartners(): Promise<BrandPartnersContent> {

  return resolveMock(mockBrandPartners);
}
