import { ReviewerIdentity } from "@/templates/first/components/testimonials/ReviewerIdentity";
import { StarRating } from "@/templates/first/components/testimonials/StarRating";
import type { Testimonial } from '@/templates/first/types';

export interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { reviewer, rating, quote, publishedAt, publishedLabel } = testimonial;

  return (
    <article className="flex h-full w-full flex-col justify-center overflow-clip rounded-xl border-[0.5px] border-line/40 bg-surface p-4 shadow-card">
      <div className="flex w-full flex-col gap-3">
        <div className="flex w-full flex-col gap-2">
          <ReviewerIdentity reviewer={reviewer} />
          <StarRating rating={rating} />
        </div>

        <div className="flex w-full flex-col gap-2">

          <blockquote className="text-2xs break-words text-slate-muted">
            &ldquo;{quote}&rdquo;
          </blockquote>
          <time dateTime={publishedAt} className="text-2xs text-ink-70">
            {publishedLabel}
          </time>
        </div>
      </div>
    </article>
  );
}
