"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductRatingSummary, ProductReviewItem } from "@/templates/second/types/productDetail";
import StarRating from "@/templates/second/components/ui/StarRating";
import { EditCommentIcon, CloseIcon } from "@/templates/second/components/ProductDetail/icons";

interface ProductReviewsProps {
  summary: ProductRatingSummary;
  reviews: ProductReviewItem[];
}

export default function ProductReviews({ summary, reviews }: ProductReviewsProps) {
  const [commentText, setCommentText] = useState("");
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(4);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmittedMessage(true);
    setCommentText("");
    setTimeout(() => {
      setSubmittedMessage(false);
      setShowCommentForm(false);
    }, 3000);
  };

  const displayedReviews = reviews.slice(0, visibleCount);

  return (
    <div className="flex w-full flex-col gap-8 rounded-2xl border border-border/30 bg-surface p-6 sm:p-8 lg:p-10">
      <h3 className="text-xl font-bold text-ink sm:text-2xl">Reviews</h3>

      {/* Top Rating Overview */}
      <div className="grid grid-cols-1 gap-6 rounded-2xl bg-surface-muted/30 p-6 md:grid-cols-[200px_1fr] md:gap-10">
        {/* Left Score Box */}
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-brand-soft/40 p-6 text-center">
          <span className="text-4xl font-bold text-ink sm:text-5xl">{summary.averageRating}</span>
          <StarRating rating={summary.averageRating} size="md" />
          <span className="text-xs text-body">of {summary.totalReviews} reviews</span>
        </div>

        {/* Right Rating Distribution Bars */}
        <div className="flex flex-col justify-center gap-3">
          {summary.distribution.map((dist) => (
            <div key={dist.label} className="flex items-center gap-3 text-xs sm:text-sm">
              <span className="w-24 shrink-0 font-medium text-ink sm:w-28">{dist.label}</span>
              <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-border/30">
                <div
                  className="h-full rounded-full bg-brand transition-all duration-500"
                  style={{ width: `${dist.percentage}%` }}
                />
              </div>
              <span className="w-8 shrink-0 text-right font-medium text-muted">{dist.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Leave Comment Field / Box */}
      <div className="flex flex-col gap-3">
        {!showCommentForm ? (
          <button
            type="button"
            onClick={() => setShowCommentForm(true)}
            className="flex items-center justify-between rounded-xl border border-border/40 bg-surface px-5 py-3.5 text-left text-sm text-body transition-colors hover:border-brand hover:text-ink"
          >
            <span>Leave Comment</span>
            <EditCommentIcon className="h-5 w-5 text-muted" />
          </button>
        ) : (
          <form onSubmit={handleCommentSubmit} className="flex flex-col gap-3 rounded-xl border border-brand/40 bg-surface-muted/20 p-4">
            <label htmlFor="user-comment" className="text-xs font-semibold text-ink">
              Write your review
            </label>
            <textarea
              id="user-comment"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows={3}
              placeholder="Share your experience with this product..."
              className="w-full rounded-lg border border-border/40 bg-surface p-3 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
            />
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowCommentForm(false)}
                className="rounded-lg px-4 py-2 text-xs font-medium text-body hover:bg-surface-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-brand px-5 py-2 text-xs font-semibold text-white transition-all hover:bg-brand-strong"
              >
                Submit Review
              </button>
            </div>
            {submittedMessage && (
              <p className="text-xs font-medium text-green-700">Thank you! Your review has been submitted for approval.</p>
            )}
          </form>
        )}
      </div>

      {/* Customer Reviews List */}
      <div className="flex flex-col divide-y divide-border/20">
        {displayedReviews.map((rev) => {
          return (
            <div key={rev.id} className="flex flex-col gap-3.5 py-6 first:pt-2">
              <div className="flex items-center justify-between">
                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-border/40 bg-surface-muted">
                    <Image
                      src={rev.author.avatar}
                      alt={rev.author.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-ink sm:text-base">
                      {rev.author.name}
                    </span>
                    <span className="text-xs text-muted">{rev.date}</span>
                  </div>
                </div>

                {/* Star Rating */}
                <StarRating rating={rev.rating} size="sm" />
              </div>

              {/* Review Comment Text */}
              <p className="text-xs leading-relaxed text-body sm:text-sm">{rev.comment}</p>

              {/* Review Photos Attachments */}
              {rev.images && rev.images.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {rev.images.map((imgSrc, imgIndex) => (
                    <button
                      key={imgIndex}
                      type="button"
                      onClick={() => setPreviewImage(imgSrc)}
                      aria-label="View user review photo preview"
                      className="group relative h-20 w-28 overflow-hidden rounded-xl border border-border/30 transition-transform active:scale-95 hover:border-brand"
                    >
                      <Image
                        src={imgSrc}
                        alt="User review attachment"
                        fill
                        sizes="(max-width: 768px) 100px, 120px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* View More Button */}
      {reviews.length > visibleCount && (
        <div className="mt-2 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 4)}
            className="flex h-11 items-center justify-center rounded-xl border border-brand/60 px-8 text-sm font-semibold text-brand transition-all hover:bg-brand-soft/40 active:scale-95"
          >
            View More
          </button>
        </div>
      )}

      {/* Lightbox Modal for review photo preview */}
      {previewImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-h-[85vh] max-w-[90vw] overflow-hidden rounded-2xl bg-surface p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              aria-label="Close photo preview"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <div className="relative h-[60vh] w-[80vw] max-w-[650px]">
              <Image
                src={previewImage}
                alt="Enlarged review photo"
                fill
                sizes="(max-width: 768px) 80vw, 650px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
