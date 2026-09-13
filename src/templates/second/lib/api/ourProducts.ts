import { resource } from "@/lib/api/resource";
import type { OurProductsData } from "@/templates/second/types/ourProducts";
import { OUR_PRODUCTS_DATA } from "@/templates/second/lib/mock/ourProducts";

export async function getOurProductsData(): Promise<OurProductsData> {
  return resource<OurProductsData>("/sections/our-products", OUR_PRODUCTS_DATA, {
    validate: (data) => Array.isArray(data.products) && Array.isArray(data.tabs),
  });
}
