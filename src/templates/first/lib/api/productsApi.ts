import { resolveMock } from "@/templates/first/lib/api/client";
import { mockBestSelling } from "@/templates/first/lib/mock/products";
import type { BestSellingContent } from '@/templates/first/types';

export async function getBestSellingProducts(): Promise<BestSellingContent> {

  return resolveMock(mockBestSelling);
}
