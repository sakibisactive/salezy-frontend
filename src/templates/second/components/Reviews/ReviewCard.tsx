import Image from "next/image";
import type { Review } from "@/templates/second/types/reviews";
import StarRating from "@/templates/second/components/ui/StarRating";
import { QuoteIcon } from "./icons";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="flex w-full flex-col justify-between gap-6 rounded-xl bg-[#222629] p-6 shadow-sm">
      <p className="line-clamp-4 text-sm leading-6 text-[#A6ACC4] sm:text-[15px]">
        {review.quote}
      </p>

      <div className="flex items-center justify-between gap-4 border-t border-white/5 pt-2">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/20">
            <Image
              src={review.authorAvatarSrc}
              alt={review.authorAvatarAlt}
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-white">{review.authorName}</span>
            <StarRating rating={review.rating} size="xs" />
          </div>
        </div>

        <QuoteIcon className="h-9 w-auto shrink-0" />
      </div>
    </div>
  );
}
