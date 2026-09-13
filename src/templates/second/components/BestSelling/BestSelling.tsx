import SectionHeader from "@/templates/second/components/ui/SectionHeader";
import { getBestSellingData } from "@/templates/second/lib/api/bestSelling";
import type { BestSellingData } from "@/templates/second/types/bestSelling";
import ProductCard from "@/templates/second/components/ui/ProductCard";

interface BestSellingProps {
  data?: BestSellingData;
  /** Cap the rail independently of how many products the API returns. */
  limit?: number;
  className?: string;
}

export default async function BestSelling({ data, limit, className = "" }: BestSellingProps) {
  const { eyebrow, heading, ctaLabel, ctaHref, products } =
    data ?? (await getBestSellingData());

  if (!products.length) return null;
  const visible = limit ? products.slice(0, limit) : products;

  return (
    <section
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16 ${className}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader
          eyebrow={eyebrow}
          heading={heading}
          actionLabel={ctaLabel}
          actionHref={ctaHref}
        />

        <div className="grid grid-cols-1 justify-items-center gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {visible.map((product, index) => (
            <ProductCard key={product.id} product={product} eager={index < 5} />
          ))}
        </div>
      </div>
    </section>
  );
}
