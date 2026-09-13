import { resource } from "@/lib/api/resource";
import { initialAboutPageData } from "@/templates/second/lib/mock/about";
import type { AboutPageData } from "@/templates/second/types/about";

export async function getAboutPageData(): Promise<AboutPageData> {
  return resource<AboutPageData>("/about", initialAboutPageData, {
    validate: (data) => Boolean(data.hero),
  });
}
