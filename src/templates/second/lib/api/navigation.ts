import { resource } from "@/lib/api/resource";
import type { HeaderData } from "@/templates/second/types/nav";
import { HEADER_DATA } from "@/templates/second/lib/mock/navigation";
import { getCategoriesMenuLinks } from "@/templates/second/lib/api/categories";

export async function getHeaderData(): Promise<HeaderData> {
  const [header, categories] = await Promise.all([
    resource<HeaderData>("/layout/header", HEADER_DATA, {
      validate: (data) => Array.isArray(data.navLinks) && data.navLinks.length > 0,
    }),
    getCategoriesMenuLinks(),
  ]);

  return {
    ...header,
    quickCategories: categories.map((category) => ({
      label: category.label,
      href: category.href,
    })),
  };
}
