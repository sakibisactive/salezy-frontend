import { Fragment } from "react";
import { SubNavCategoryLink } from "@/templates/first/components/subnavbar/SubNavCategoryLink";
import { SubNavDivider } from "@/templates/first/components/subnavbar/SubNavDivider";
import { getSubNavCategories } from "@/templates/first/lib/api/navigationApi";
import type { SubNavCategory } from "@/templates/first/types";

interface SubNavbarProps {
  categories?: SubNavCategory[];
}

export async function SubNavbar({ categories: injected }: SubNavbarProps = {}) {
  const categories = injected ?? (await getSubNavCategories());
  if (!categories.length) return null;

  return (
    <div className="w-full bg-brand-navy">
      <nav
        aria-label="Product categories"
        className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-4 px-4 py-2 sm:px-6 lg:px-8 xl:h-[42px] xl:justify-between xl:gap-x-0 xl:px-0"
      >
        {categories.map((category, index) => (
          <Fragment key={category.id}>
            {index > 0 && <SubNavDivider />}
            <SubNavCategoryLink category={category} />
          </Fragment>
        ))}
      </nav>
    </div>
  );
}
