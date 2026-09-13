import { resource } from "@/lib/api/resource";
import type { PromoBannerData } from "@/templates/second/types/promoBanner";
import { PROMO_BANNER_DATA } from "@/templates/second/lib/mock/promoBanner";

export async function getPromoBannerData(): Promise<PromoBannerData> {
  return resource<PromoBannerData>("/sections/promo-banner", PROMO_BANNER_DATA);
}
