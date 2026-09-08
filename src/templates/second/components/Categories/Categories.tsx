import SectionHeader from "@/templates/second/components/ui/SectionHeader";
import { getCategoriesData } from "@/templates/second/lib/api/categories";
import CategoryCard from "./CategoryCard";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

export default async function Categories() {
  const { eyebrow, heading, categories } = await getCategoriesData();
  const largeCategories = categories.filter((c) => c.size === "large");
  const smallCategories = categories.filter((c) => c.size === "small");

  return (
    <section className="w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader
          eyebrow={eyebrow}
          heading={heading}
          action={
            <div className="flex items-center">
              <button
                type="button"
                aria-label="Previous categories"
                className="flex h-12 w-12 items-center justify-center text-ink hover:text-brand"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                aria-label="Next categories"
                className="flex h-12 w-12 items-center justify-center text-ink hover:text-brand"
              >
                <ChevronRightIcon />
              </button>
            </div>
          }
        />

        <div className="flex flex-col gap-[30px]">
          {largeCategories.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[30px]">
              {largeCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
          {smallCategories.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[29px] md:grid-cols-3 xl:grid-cols-5">
              {smallCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
