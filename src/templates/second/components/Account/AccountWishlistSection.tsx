import type { Product } from "@/templates/second/types/product";
import ProductCard from "@/templates/second/components/ui/ProductCard";
import SectionHeader from "@/templates/second/components/ui/SectionHeader";

interface AccountWishlistSectionProps {
  products: Product[];
  eyebrow?: string;
  title?: string;
  actionLabel?: string;
  viewAllHref?: string;
}

export default function AccountWishlistSection({
  products,
  eyebrow,
  title = "Wishlist",
  actionLabel,
  viewAllHref,
}: AccountWishlistSectionProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className="w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16 border-t border-border/30">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          actionLabel={actionLabel}
          actionHref={viewAllHref}
        />

        {/* 5-Column Product Grid with Left Alignment */}
        <div className="grid grid-cols-1 justify-items-center gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:justify-items-start">
          {products.slice(0, 5).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
