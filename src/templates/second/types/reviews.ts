export interface Review {
  id: string;
  quote: string;
  authorName: string;
  authorAvatarSrc: string;
  authorAvatarAlt: string;
  rating: number;
}

export interface ReviewsData {
  heading: string;
  subheading: string;
  reviews: Review[];
}
