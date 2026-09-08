import { Icon } from "@/templates/first/components/ui/Icon";
import { MAX_RATING } from "@/templates/first/lib/constants";

export interface StarRatingProps {

  rating: number;
}

export function StarRating({ rating }: StarRatingProps) {
  const filled = Math.max(0, Math.min(MAX_RATING, Math.round(rating)));

  return (
    <div
      role="img"
      aria-label={`Rated ${filled} out of ${MAX_RATING}`}
      className="flex items-start"
    >
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <Icon
          key={index}
          src="/first/images/icons/star-filled.svg"
          width={16}
          height={16}
          className={`size-4 ${index < filled ? "" : "opacity-25"}`}
        />
      ))}
    </div>
  );
}
