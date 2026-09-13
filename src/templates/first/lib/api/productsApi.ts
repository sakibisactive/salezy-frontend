import { resource } from "@/lib/api/resource";
import { mockBestSelling } from "@/templates/first/lib/mock/products";
import type { BestSellingContent } from "@/templates/first/types";

export async function getBestSellingProducts(): Promise<BestSellingContent> {
  return resource<BestSellingContent>("/sections/best-selling", mockBestSelling, {
    validate: (data) => Array.isArray(data.products),
  });
}
