import { resourceList } from "@/lib/api/resource";
import { mockCategories } from "@/templates/first/lib/mock/categories";
import type { Category } from "@/templates/first/types";

export async function getCategories(): Promise<Category[]> {
  return resourceList<Category>("/categories", mockCategories);
}
