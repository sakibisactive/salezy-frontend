import { getReviewsData } from "@/templates/second/lib/api/reviews";
import ReviewCard from "./ReviewCard";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

export default async function Reviews() {
  const { heading, subheading, reviews } = await getReviewsData();

  return (
    <section className="w-full bg-ink-soft px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8">
        <div className="flex max-w-[784px] flex-col items-center gap-4 text-center">
          <h2 className="text-3xl font-bold text-white lg:text-[48px]">{heading}</h2>
          <p className="text-lg whitespace-pre-line text-white/80">{subheading}</p>
        </div>

        <div className="flex w-full flex-col items-center gap-8">
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous review" className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-panel text-white hover:bg-brand">
              <ArrowLeftIcon className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Next review" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FC4B37] text-white hover:bg-brand">
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
