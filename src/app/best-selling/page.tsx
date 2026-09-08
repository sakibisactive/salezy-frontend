import SecondCategoryListingPage from "@/templates/second/pages/CategoryListingPage";
import SecondLayout from "@/templates/second/layout";

export default async function BestSellingPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = Promise.resolve({ slug: "best-selling" });

  return (
    <SecondLayout>
      <SecondCategoryListingPage params={params} searchParams={searchParams} />
    </SecondLayout>
  );
}
