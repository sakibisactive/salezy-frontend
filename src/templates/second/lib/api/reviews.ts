import type { ReviewsData } from "@/templates/second/types/reviews";
import { REVIEWS_DATA } from "@/templates/second/lib/mock/reviews";
export async function getReviewsData(): Promise<ReviewsData> {
  return REVIEWS_DATA;
}
