import type { Product } from "@/templates/second/types/product";
import ProductCard from "@/templates/second/components/ui/ProductCard";

export default function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) {
    return (
      <div className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-border/40 bg-surface p-12 text-center">
        <p className="text-lg font-semibold text-ink">No products match your filters</p>
        <p className="text-sm text-body">Try removing a filter or expanding the price range.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 justify-items-center gap-x-5 gap-y-8 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} eager={index < 4} />
      ))}
    </div>
  );
}
