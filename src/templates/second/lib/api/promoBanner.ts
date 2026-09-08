import type { PromoBannerData } from "@/templates/second/types/promoBanner";
import { PROMO_BANNER_DATA } from "@/templates/second/lib/mock/promoBanner";
export async function getPromoBannerData(): Promise<PromoBannerData> {
  return PROMO_BANNER_DATA;
}
