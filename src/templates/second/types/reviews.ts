export interface Review {
  id: string;
  quote: string;
  authorName: string;
  authorAvatarSrc: string;
  authorAvatarAlt: string;
  rating: number;
  /** Optional context the card renders when present. */
  authorRole?: string;
  publishedAt?: string;
  /** Product this review refers to, for deep-linking. */
  productSlug?: string;
}

export interface ReviewsData {
  heading: string;
  subheading: string;
  reviews: Review[];
}
