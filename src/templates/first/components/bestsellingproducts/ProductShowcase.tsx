"use client";

import { useMemo, useState } from "react";
import { PagerArrow } from "@/templates/first/components/bestsellingproducts/PagerArrow";
import { ProductCard } from "@/templates/first/components/bestsellingproducts/ProductCard";
import { ProductFilterTabs } from "@/templates/first/components/bestsellingproducts/ProductFilterTabs";
import { SectionHeading } from "@/templates/first/components/ui/SectionHeading";
import { BEST_SELLING_HEADING, PRODUCTS_PER_PAGE } from "@/templates/first/lib/constants";
import type { BestSellingContent, ProductFilterId } from '@/templates/first/types';

export interface ProductShowcaseProps extends BestSellingContent {

  headingId: string;
}

export function ProductShowcase({
  filters,
  products,
  headingId,
}: ProductShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<ProductFilterId>("all");
  const [page, setPage] = useState(0);

  const visible = useMemo(
    () =>
      activeFilter === "all"
        ? products
        : products.filter((product) => product.tags.includes(activeFilter)),
    [products, activeFilter],
  );

  const pageCount = Math.max(1, Math.ceil(visible.length / PRODUCTS_PER_PAGE));

  const currentPage = Math.max(0, Math.min(page, pageCount - 1));
  const start = currentPage * PRODUCTS_PER_PAGE;
  const pageProducts = visible.slice(start, start + PRODUCTS_PER_PAGE);

  const changeFilter = (id: ProductFilterId) => {
    setActiveFilter(id);
    setPage(0);
  };

  return (
    <div className="flex w-full flex-col items-center gap-8">

      <SectionHeading
        className="flex-wrap"
        id={headingId}
        title={BEST_SELLING_HEADING}
        action={
          <ProductFilterTabs
            filters={filters}
            activeId={activeFilter}
            onChange={changeFilter}
          />
        }
      />

      <ul className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pageProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>

      <div className="flex items-center gap-2">
        <PagerArrow
          direction="back"
          label="Previous products"
          disabled={currentPage === 0}
          onClick={() => setPage(currentPage - 1)}
        />
        <PagerArrow
          direction="forward"
          label="Next products"
          disabled={currentPage >= pageCount - 1}
          onClick={() => setPage(currentPage + 1)}
        />
      </div>
    </div>
  );
}
