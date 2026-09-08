import SecondCategoryListingPage from "@/templates/second/pages/CategoryListingPage";
import SecondLayout from "@/templates/second/layout";

export default async function NewArrivalsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = Promise.resolve({ slug: "new-arrivals" });

  return (
    <SecondLayout>
      <SecondCategoryListingPage params={params} searchParams={searchParams} />
    </SecondLayout>
  );
}
