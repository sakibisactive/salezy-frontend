import SectionHeader from "@/templates/second/components/ui/SectionHeader";
import type { Product } from "@/templates/second/types/product";
import ProductCard from "@/templates/second/components/ui/ProductCard";

interface RelatedProductsProps {
  products: Product[];
  viewAllHref?: string;
}

export default function RelatedProducts({
  products,
  viewAllHref = "/category/phones",
}: RelatedProductsProps) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-surface px-4 py-12 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader
          heading="Related Products"
          actionLabel="View All"
          actionHref={viewAllHref}
        />

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {products.map((product) => (
            <div key={product.id} className="flex justify-center">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
