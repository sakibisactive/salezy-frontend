import type { Metadata } from "next";
import { getCategoryListingData } from "@/templates/second/lib/api/categoryListing";
import { parseCategoryFilters } from "@/templates/second/lib/categoryFilters";
import CategoryBreadcrumb from "@/templates/second/components/CategoryListing/CategoryBreadcrumb";
import CategoryChipStrip from "@/templates/second/components/ui/CategoryChipStrip";
import FilterSidebar from "@/templates/second/components/CategoryListing/FilterSidebar";
import AppliedFiltersBar from "@/templates/second/components/CategoryListing/AppliedFiltersBar";
import ProductViewContainer from "@/templates/second/components/CategoryListing/ProductViewContainer";
import Pagination from "@/templates/second/components/CategoryListing/Pagination";
import TrustBadges from "@/templates/second/components/TrustBadges/TrustBadges";
import Reviews from "@/templates/second/components/Reviews/Reviews";
import Footer from "@/templates/second/components/Footer/Footer";
import { pageTitle, siteConfig } from "@/config/site";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const rawSearchParams = (await searchParams) ?? {};
  const filters = parseCategoryFilters(rawSearchParams);
  const data = await getCategoryListingData(slug, filters);
  const currentLabel = data.breadcrumb[data.breadcrumb.length - 1]?.label ?? slug;

  return {
    title: currentLabel,
    description: `Shop ${currentLabel} at ${siteConfig.name}. Explore top brands, features, and great deals.`,
  };
}

export default async function CategoryListingPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await params;
  const rawSearchParams = await searchParams;
  const filters = parseCategoryFilters(rawSearchParams);
  const basePath = `/category/${slug}`;

  const data = await getCategoryListingData(slug, filters);
  const currentLabel = data.breadcrumb[data.breadcrumb.length - 1]?.label ?? slug;

  return (
    <div>
      <h1 className="sr-only">{pageTitle(currentLabel)}</h1>

      <CategoryBreadcrumb items={data.breadcrumb} />
      <CategoryChipStrip chips={data.categoryChips} activeChipId={data.activeCategoryChipId} />

      <section className="w-full bg-surface-page px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 lg:flex-row lg:items-start lg:gap-8">
          <FilterSidebar groups={data.filterGroups} filters={filters} basePath={basePath} />

          <div className="flex min-w-0 flex-1 flex-col gap-8">
            <AppliedFiltersBar
              filters={data.appliedFilters}
              currentFilters={filters}
              basePath={basePath}
            />

            <ProductViewContainer
              totalResults={data.totalResults}
              currentPage={data.currentPage}
              pageSize={data.pageSize}
              sortOptions={data.sortOptions}
              activeSortId={data.activeSortId}
              filters={filters}
              basePath={basePath}
              products={data.products}
            />

            <Pagination
              currentPage={data.currentPage}
              totalPages={data.totalPages}
              filters={filters}
              basePath={basePath}
            />
          </div>
        </div>
      </section>

      <TrustBadges />
      <Reviews />
      <Footer />
    </div>
  );
}
