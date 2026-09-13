import type { Metadata } from "next";
import SecondCategoryListingPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/CategoryListingPage";
import { withLayout } from "@/templates/registry";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({
  params,
  searchParams,
}: CategoryPageProps): Promise<Metadata> {
  return secondGenerateMetadata({ params, searchParams });
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  return withLayout(<SecondCategoryListingPage params={params} searchParams={searchParams} />, "category");
}
