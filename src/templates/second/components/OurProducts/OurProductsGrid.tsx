"use client";

import { useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/templates/second/types/product";
import type { ProductFilterTab } from "@/templates/second/types/ourProducts";
import ProductCard from "@/templates/second/components/ui/ProductCard";
import Link from "next/link";
import FilterTabs from "./FilterTabs";

const ALL_TAB_ID = "all";

interface OurProductsGridProps {
  tabs: ProductFilterTab[];
  activeTabId: string;
  products: Product[];
  ctaLabel: string;
  ctaHref: string;
  children: ReactNode;
}

export default function OurProductsGrid({
  tabs,
  activeTabId,
  products,
  ctaLabel,
  children,
}: OurProductsGridProps) {
  const [activeTab, setActiveTab] = useState(activeTabId);

  const visibleProducts = useMemo(
    () =>
      activeTab === ALL_TAB_ID
        ? products.slice(0, 10)
        : products.filter((product) => product.tagIds?.includes(activeTab)),
    [activeTab, products]
  );

  const currentCtaHref = `/category/${activeTab}`;

  return (
    <>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        {children}
        <FilterTabs tabs={tabs} activeTabId={activeTab} onSelect={setActiveTab} />
      </div>

      {visibleProducts.length > 0 ? (
        <div className="grid grid-cols-1 justify-items-center gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-base leading-6 text-body">
          No products in this category yet.
        </p>
      )}

      <Link
        href={currentCtaHref}
        className="mx-auto flex items-center justify-center gap-2.5 rounded-lg border border-brand/40 bg-brand px-8 py-4 text-base leading-6 font-semibold text-surface-soft hover:bg-brand-strong transition-colors"
      >
        {ctaLabel}
      </Link>
    </>
  );
}
