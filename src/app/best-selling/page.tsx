import type { Metadata } from "next";
import SecondCategoryListingPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/CategoryListingPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const params = Promise.resolve({ slug: "best-selling" });
  return secondGenerateMetadata({ params, searchParams });
}

export default async function BestSellingPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = Promise.resolve({ slug: "best-selling" });

  return withLayout(<SecondCategoryListingPage params={params} searchParams={searchParams} />, "category");
}
