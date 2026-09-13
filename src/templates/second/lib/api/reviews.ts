import { resource } from "@/lib/api/resource";
import type { ReviewsData } from "@/templates/second/types/reviews";
import { REVIEWS_DATA } from "@/templates/second/lib/mock/reviews";

export async function getReviewsData(): Promise<ReviewsData> {
  return resource<ReviewsData>("/sections/reviews", REVIEWS_DATA, {
    validate: (data) => Array.isArray(data.reviews),
  });
}
