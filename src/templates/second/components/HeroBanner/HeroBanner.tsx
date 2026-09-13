import { getHeroData } from "@/templates/second/lib/api/hero";
import type { HeroData } from "@/templates/second/types/hero";
import CategoriesMenu from "./CategoriesMenu";
import PromoBanner from "./PromoBanner";

interface HeroBannerProps {
  data?: HeroData;
  className?: string;
}

export default async function HeroBanner({ data, className = "" }: HeroBannerProps) {
  const { categories, promo } = data ?? (await getHeroData());

  return (
    <section
      className={`w-full bg-surface px-4 py-6 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-8 ${className}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-6 lg:flex-row lg:items-stretch">
        <CategoriesMenu categories={categories} />
        <PromoBanner promo={promo} />
      </div>
    </section>
  );
}
