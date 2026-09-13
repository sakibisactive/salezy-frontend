import { getReviewsData } from "@/templates/second/lib/api/reviews";
import type { ReviewsData } from "@/templates/second/types/reviews";
import ReviewsCarousel from "./ReviewsCarousel";

interface ReviewsProps {
  data?: ReviewsData;
  className?: string;
}

export default async function Reviews({ data, className = "" }: ReviewsProps) {
  const { heading, subheading, reviews } = data ?? (await getReviewsData());
  if (!reviews.length) return null;

  return (
    <section
      className={`w-full bg-ink-soft px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16 ${className}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8">
        <div className="flex max-w-[784px] flex-col items-center gap-4 text-center">
          <h2 className="text-3xl font-bold text-white lg:text-[48px]">{heading}</h2>
          <p className="text-lg whitespace-pre-line text-white/80">{subheading}</p>
        </div>

        <ReviewsCarousel reviews={reviews} />
      </div>
    </section>
  );
}
