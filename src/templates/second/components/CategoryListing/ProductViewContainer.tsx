"use client";

import type { CategoryListingFilters, SortOption } from "@/templates/second/types/categoryListing";
import type { Product } from "@/templates/second/types/product";
import { useCatalogStore } from "@/store/useCatalogStore";
import ResultsToolbar from "./ResultsToolbar";
import ProductGrid from "./ProductGrid";
import ProductListCard from "./ProductListCard";
import EmptyState from "@/templates/second/components/ui/EmptyState";

interface ProductViewContainerProps {
  totalResults: number;
  currentPage: number;
  pageSize: number;
  sortOptions: SortOption[];
  activeSortId: string;
  filters: CategoryListingFilters;
  basePath: string;
  products: Product[];
}

export default function ProductViewContainer({
  totalResults,
  currentPage,
  pageSize,
  sortOptions,
  activeSortId,
  filters,
  basePath,
  products,
}: ProductViewContainerProps) {
  const viewMode = useCatalogStore((state) => state.viewMode);
  const setViewMode = useCatalogStore((state) => state.setViewMode);

  return (
    <div className="flex flex-col gap-6">
      <ResultsToolbar
        totalResults={totalResults}
        currentPage={currentPage}
        pageSize={pageSize}
        sortOptions={sortOptions}
        activeSortId={activeSortId}
        filters={filters}
        basePath={basePath}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {products.length === 0 ? (
        <EmptyState
          title="No products match your filters"
          description="Try removing a filter or expanding the price range."
          variant="card"
        />
      ) : viewMode === "grid" ? (
        <ProductGrid products={products} />
      ) : (
        <div className="flex flex-col gap-4">
          {products.map((product, index) => (
            <ProductListCard key={product.id} product={product} eager={index < 2} />
          ))}
        </div>
      )}
    </div>
  );
}
