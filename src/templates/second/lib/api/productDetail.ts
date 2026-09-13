import { resource } from "@/lib/api/resource";
import type { ProductDetailData } from "@/templates/second/types/productDetail";
import { buildProductDetail } from "@/templates/second/lib/mock/productDetailBuilder";
import { findProduct } from "@/templates/second/lib/mock/categoryListing";

/**
 * Full detail payload for one product, by slug.
 *
 * Returns `null` for an unknown slug so the route can render a 404 rather than
 * showing an unrelated product under the requested URL.
 */
export async function getProductDetail(slug: string): Promise<ProductDetailData | null> {
  if (!slug) return null;

  const product = findProduct(slug);

  return resource<ProductDetailData | null>(
    `/products/${encodeURIComponent(slug)}`,
    () => (product ? buildProductDetail(product) : null),
    { validate: (data) => data === null || Boolean(data.id && data.name) }
  );
}
