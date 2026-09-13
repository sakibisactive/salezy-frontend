export interface ReviewerAvatar {
  src: string;
  width: number;
  height: number;
}

export interface Reviewer {
  name: string;

  role: string;
  avatar: ReviewerAvatar;
}

export interface Testimonial {
  id: string;
  reviewer: Reviewer;

  rating: number;

  quote: string;

  publishedAt: string;

  publishedLabel: string;
}

export interface TestimonialsContent {
  heading?: string;
  testimonials: Testimonial[];
}
