import { resource } from "@/lib/api/resource";
import type { HeroData } from "@/templates/second/types/hero";
import { HERO_DATA } from "@/templates/second/lib/mock/hero";
import { getCategoriesMenuLinks } from "@/templates/second/lib/api/categories";

export async function getHeroData(): Promise<HeroData> {
  const [hero, categories] = await Promise.all([
    resource<HeroData>("/sections/hero", HERO_DATA, {
      validate: (data) => Boolean(data.promo),
    }),
    getCategoriesMenuLinks(),
  ]);

  // The hero menu always mirrors the live category list rather than a
  // second, drift-prone copy of it.
  return {
    ...hero,
    categories: categories.map((cat) => ({ label: cat.label, href: cat.href })),
  };
}
