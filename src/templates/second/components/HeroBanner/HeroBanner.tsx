import { getHeroData } from "@/templates/second/lib/api/hero";
import CategoriesMenu from "./CategoriesMenu";
import PromoBanner from "./PromoBanner";

export default async function HeroBanner() {
  const { categories, promo } = await getHeroData();

  return (
    <section className="w-full bg-surface px-4 py-6 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-8">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-6 lg:flex-row lg:items-stretch">
        <CategoriesMenu categories={categories} />
        <PromoBanner promo={promo} />
      </div>
    </section>
  );
}
