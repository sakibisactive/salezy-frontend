"use client";

import { useState } from "react";
import type { Review } from "@/templates/second/types/reviews";
import ReviewCard from "./ReviewCard";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

/** How many cards are visible at the widest breakpoint. */
const PAGE_SIZE = 3;

interface ReviewsCarouselProps {
  reviews: Review[];
}

export default function ReviewsCarousel({ reviews }: ReviewsCarouselProps) {
  const [page, setPage] = useState(0);
  const pageCount = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE));

  // Wrap around so the arrows are never dead ends.
  const go = (delta: number) => setPage((current) => (current + delta + pageCount) % pageCount);

  const visible = reviews.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div
        className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        aria-live="polite"
      >
        {visible.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {pageCount > 1 && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous reviews"
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-ink-panel text-white transition-colors hover:bg-brand"
          >
            <ArrowLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next reviews"
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-strong"
          >
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
