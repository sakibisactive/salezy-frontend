import { DealWidget } from "@/templates/first/components/herowidgets/DealWidget";
import { ProductWidget } from "@/templates/first/components/herowidgets/ProductWidget";
import { PromoWidget } from "@/templates/first/components/herowidgets/PromoWidget";
import { getHeroWidgets } from "@/templates/first/lib/api/widgetsApi";
import type { HeroWidgetsContent } from "@/templates/first/types";

interface HeroWidgetsProps {
  /** Inject data to reuse this section anywhere; omit to self-fetch. */
  data?: HeroWidgetsContent;
}

export async function HeroWidgets({ data }: HeroWidgetsProps = {}) {
  const { promo, deal, product } = data ?? (await getHeroWidgets());

  return (
    <section aria-label="Featured offers" className="w-full bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 xl:px-0 xl:py-8">
        <div className="flex w-full flex-col items-start gap-[21.818px] xl:flex-row">
          <PromoWidget promo={promo} />

          <div className="flex w-full flex-col gap-[21.818px] xl:w-[385.455px] xl:shrink-0">
            <DealWidget deal={deal} />
            <ProductWidget product={product} />
          </div>
        </div>
      </div>
    </section>
  );
}
