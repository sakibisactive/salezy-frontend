import type { HeroData } from "@/templates/second/types/hero";
import { HERO_DATA } from "@/templates/second/lib/mock/hero";
import { getCategoriesMenuLinks } from "@/templates/second/lib/api/categories";

export async function getHeroData(): Promise<HeroData> {
  const dynamicCategories = await getCategoriesMenuLinks();

  return {
    ...HERO_DATA,
    categories: dynamicCategories.map((cat) => ({
      label: cat.label,
      href: cat.href,
    })),
  };
}
