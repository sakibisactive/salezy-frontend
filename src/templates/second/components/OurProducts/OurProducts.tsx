import SectionHeader from "@/templates/second/components/ui/SectionHeader";
import { getOurProductsData } from "@/templates/second/lib/api/ourProducts";
import type { OurProductsData } from "@/templates/second/types/ourProducts";
import OurProductsGrid from "./OurProductsGrid";

interface OurProductsProps {
  data?: OurProductsData;
  className?: string;
}

export default async function OurProducts({ data, className = "" }: OurProductsProps) {
  const { eyebrow, heading, tabs, activeTabId, products, ctaLabel, ctaHref } =
    data ?? (await getOurProductsData());

  if (!products.length) return null;

  return (
    <section
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16 ${className}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <OurProductsGrid
          tabs={tabs}
          activeTabId={activeTabId}
          products={products}
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
        >
          <SectionHeader eyebrow={eyebrow} heading={heading} />
        </OurProductsGrid>
      </div>
    </section>
  );
}
