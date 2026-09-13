import { resource } from "@/lib/api/resource";
import type { BestSellingData } from "@/templates/second/types/bestSelling";
import { BEST_SELLING_DATA } from "@/templates/second/lib/mock/bestSelling";

export async function getBestSellingData(): Promise<BestSellingData> {
  return resource<BestSellingData>("/sections/best-selling", BEST_SELLING_DATA, {
    validate: (data) => Array.isArray(data.products),
  });
}
