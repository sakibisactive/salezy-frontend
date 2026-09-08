import SecondCategoryListingPage from "@/templates/second/pages/CategoryListingPage";
import SecondLayout from "@/templates/second/layout";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <SecondLayout>
      <SecondCategoryListingPage params={params} searchParams={searchParams} />
    </SecondLayout>
  );
}
