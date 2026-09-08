import SectionHeader from "@/templates/second/components/ui/SectionHeader";
import type { Product } from "@/templates/second/types/product";
import ProductCard from "@/templates/second/components/ui/ProductCard";

interface CartRelatedProductsProps {
  products: Product[];
  eyebrow?: string;
  heading?: string;
  viewAllHref?: string;
  viewAllText?: string;
}

export default function CartRelatedProducts({
  products,
  eyebrow = "This Month",
  heading = "Related Products",
  viewAllHref = "/category/phones",
  viewAllText = "View All",
}: CartRelatedProductsProps) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader
          eyebrow={eyebrow}
          heading={heading}
          actionLabel={viewAllText}
          actionHref={viewAllHref}
        />

        {/* Product Cards Grid (5 in a row on desktop) */}
        <div className="grid grid-cols-1 justify-items-center gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {products.slice(0, 5).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
