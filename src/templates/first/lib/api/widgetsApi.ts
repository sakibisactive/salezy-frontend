import { resource } from "@/lib/api/resource";
import { mockHeroWidgets } from "@/templates/first/lib/mock/widgets";
import type { HeroWidgetsContent } from "@/templates/first/types";

export async function getHeroWidgets(): Promise<HeroWidgetsContent> {
  return resource<HeroWidgetsContent>("/sections/hero-widgets", mockHeroWidgets);
}
