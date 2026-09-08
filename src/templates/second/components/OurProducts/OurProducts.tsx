import SectionHeader from "@/templates/second/components/ui/SectionHeader";
import { getOurProductsData } from "@/templates/second/lib/api/ourProducts";
import OurProductsGrid from "./OurProductsGrid";

export default async function OurProducts() {
  const { eyebrow, heading, tabs, activeTabId, products, ctaLabel, ctaHref } =
    await getOurProductsData();

  return (
    <section className="w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16">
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
