import { ProductShowcase } from "@/templates/first/components/bestsellingproducts/ProductShowcase";
import { getBestSellingProducts } from "@/templates/first/lib/api/productsApi";
import type { BestSellingContent } from "@/templates/first/types";

interface BestSellingProductsProps {
  data?: BestSellingContent;
}

const HEADING_ID = "best-selling-products";

export async function BestSellingProducts({ data }: BestSellingProductsProps = {}) {
  const { filters, products } = data ?? (await getBestSellingProducts());
  if (!products.length) return null;

  return (
    <section aria-labelledby={HEADING_ID} className="w-full bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 xl:px-0 xl:py-8">
        <ProductShowcase
          filters={filters}
          products={products}
          headingId={HEADING_ID}
        />
      </div>
    </section>
  );
}
