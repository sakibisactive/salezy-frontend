import { resolveMock } from "@/templates/first/lib/api/client";
import { mockHeroWidgets } from "@/templates/first/lib/mock/widgets";
import type { HeroWidgetsContent } from '@/templates/first/types';

export async function getHeroWidgets(): Promise<HeroWidgetsContent> {

  return resolveMock(mockHeroWidgets);
}
