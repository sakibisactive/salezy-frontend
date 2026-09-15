export interface Review {
  id: string;
  quote: string;
  authorName: string;
  authorAvatarSrc: string;
  authorAvatarAlt: string;
  rating: number;
  authorRole?: string;
  publishedAt?: string;
  productSlug?: string;
}

export interface ReviewsData {
  heading: string;
  subheading: string;
  reviews: Review[];
}
