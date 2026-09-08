import type { BestSellingData } from "@/templates/second/types/bestSelling";
import { BEST_SELLING_DATA } from "@/templates/second/lib/mock/bestSelling";
export async function getBestSellingData(): Promise<BestSellingData> {
  return BEST_SELLING_DATA;
}
