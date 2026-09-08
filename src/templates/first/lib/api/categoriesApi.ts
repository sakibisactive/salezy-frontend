import { resolveMock } from "@/templates/first/lib/api/client";
import { mockCategories } from "@/templates/first/lib/mock/categories";
import type { Category } from '@/templates/first/types';

export async function getCategories(): Promise<Category[]> {

  return resolveMock(mockCategories);
}
