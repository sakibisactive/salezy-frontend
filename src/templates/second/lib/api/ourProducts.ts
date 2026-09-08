import type { OurProductsData } from "@/templates/second/types/ourProducts";
import { OUR_PRODUCTS_DATA } from "@/templates/second/lib/mock/ourProducts";
export async function getOurProductsData(): Promise<OurProductsData> {
  return OUR_PRODUCTS_DATA;
}
