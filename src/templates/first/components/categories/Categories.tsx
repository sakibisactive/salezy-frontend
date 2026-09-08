import { CategoryCarousel } from "@/templates/first/components/categories/CategoryCarousel";
import { getCategories } from "@/templates/first/lib/api/categoriesApi";

const HEADING_ID = "browse-by-category";

export async function Categories() {
  const categories = await getCategories();

  return (
    <section aria-labelledby={HEADING_ID} className="w-full bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 xl:px-0 xl:py-8">
        <CategoryCarousel categories={categories} headingId={HEADING_ID} />
      </div>
    </section>
  );
}
