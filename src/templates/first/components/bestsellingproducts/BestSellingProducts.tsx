import { ProductShowcase } from "@/templates/first/components/bestsellingproducts/ProductShowcase";
import { getBestSellingProducts } from "@/templates/first/lib/api/productsApi";

const HEADING_ID = "best-selling-products";

export async function BestSellingProducts() {
  const { filters, products } = await getBestSellingProducts();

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
