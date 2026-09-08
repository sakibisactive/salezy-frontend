"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CarouselArrow } from "@/templates/first/components/categories/CarouselArrow";
import { CategoryCard } from "@/templates/first/components/categories/CategoryCard";
import { SectionHeading } from "@/templates/first/components/ui/SectionHeading";
import { CATEGORIES_HEADING } from "@/templates/first/lib/constants";
import type { Category } from '@/templates/first/types';

const CARD_PITCH = 205.4;

export interface CategoryCarouselProps {
  categories: Category[];

  headingId: string;
}

export function CategoryCarousel({
  categories,
  headingId,
}: CategoryCarouselProps) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  const syncArrows = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth;
    setCanScrollBack(scroller.scrollLeft > 1);
    setCanScrollForward(scroller.scrollLeft < maxScrollLeft - 1);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    syncArrows();
    const observer = new ResizeObserver(syncArrows);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [syncArrows]);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    scrollerRef.current?.scrollBy({
      left: direction * CARD_PITCH,
      behavior: "smooth",
    });
  }, []);

  return (
    <div className="flex w-full flex-col items-start gap-8">
      <SectionHeading
        id={headingId}
        title={CATEGORIES_HEADING}
        action={
          <div className="flex shrink-0 items-center justify-end">
            <CarouselArrow
              direction="back"
              label="Previous categories"
              disabled={!canScrollBack}
              onClick={() => scrollByCard(-1)}
            />
            <CarouselArrow
              direction="forward"
              label="Next categories"
              disabled={!canScrollForward}
              onClick={() => scrollByCard(1)}
            />
          </div>
        }
      />

      <div className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 xl:gap-[32px]">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
