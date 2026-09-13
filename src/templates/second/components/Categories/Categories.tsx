import SectionHeader from "@/templates/second/components/ui/SectionHeader";
import { getCategoriesData } from "@/templates/second/lib/api/categories";
import type { CategoriesData } from "@/templates/second/types/categories";
import CategoryCard from "./CategoryCard";

interface CategoriesProps {
  data?: CategoriesData;
  className?: string;
}

export default async function Categories({ data, className = "" }: CategoriesProps) {
  const { eyebrow, heading, categories } = data ?? (await getCategoriesData());
  if (!categories.length) return null;

  const largeCategories = categories.filter((category) => category.size === "large");
  const smallCategories = categories.filter((category) => category.size !== "large");

  return (
    <section
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16 ${className}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader eyebrow={eyebrow} heading={heading} />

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
