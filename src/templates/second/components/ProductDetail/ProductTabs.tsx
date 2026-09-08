"use client";

import { useState, useEffect } from "react";
import type { ProductDetailData } from "@/templates/second/types/productDetail";
import ProductSpecifications from "@/templates/second/components/ProductDetail/ProductSpecifications";
import ProductDescription from "@/templates/second/components/ProductDetail/ProductDescription";
import ProductWarranty from "@/templates/second/components/ProductDetail/ProductWarranty";
import ProductReviews from "@/templates/second/components/ProductDetail/ProductReviews";
import Tabs from "@/templates/second/components/ui/Tabs";

interface ProductTabsProps {
  product: ProductDetailData;
}

type TabSectionId = "specification" | "description" | "warranty" | "reviews";

export default function ProductTabs({ product }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabSectionId>("specification");

  const tabs: { id: TabSectionId; label: string }[] = [
    { id: "specification", label: "Specification" },
    { id: "description", label: "Description" },
    { id: "warranty", label: "Warranty" },
    { id: "reviews", label: `Reviews (${product.reviews.length})` },
  ];

  const handleTabClick = (id: TabSectionId) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100; // Account for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds: TabSectionId[] = ["specification", "description", "warranty", "reviews"];
      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveTab(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="w-full bg-surface-page px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10">
        {/* Sticky/Smooth Tabs Navigation Bar */}
        <div className="sticky top-20 z-20 -mx-4 border-b border-border/30 bg-surface-page/95 px-4 py-3 backdrop-blur-md sm:mx-0 sm:px-0">
          <Tabs
            items={tabs}
            activeId={activeTab}
            onChange={(id) => handleTabClick(id as TabSectionId)}
            variant="outline"
          />
        </div>

        {/* All Sections Rendered in the Same Continuous Flow */}
        <div className="flex flex-col gap-10 sm:gap-14">
          <div id="specification" className="scroll-mt-28">
            <ProductSpecifications specifications={product.specifications} />
          </div>

          <div id="description" className="scroll-mt-28">
            <ProductDescription sections={product.fullDescription} />
          </div>

          <div id="warranty" className="scroll-mt-28">
            <ProductWarranty warranty={product.warranty} />
          </div>

          <div id="reviews" className="scroll-mt-28">
            <ProductReviews
              summary={product.reviewsSummary}
              reviews={product.reviews}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
