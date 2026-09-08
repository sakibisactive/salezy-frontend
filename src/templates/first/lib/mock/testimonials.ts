import type { Reviewer, Testimonial, TestimonialsContent } from '@/templates/first/types';
import { MAX_RATING } from "@/templates/first/lib/constants";

const REVIEWER_AVATAR: Reviewer["avatar"] = {
  src: "/first/images/testimonials/brian-clark.jpg",
  width: 160,
  height: 160,
};

const testimonials: Testimonial[] = [
  {
    id: "brian-clark",
    reviewer: {
      name: "Brian Clark",
      role: "VP of Marketing at Snapchat",
      avatar: REVIEWER_AVATAR,
    },
    rating: MAX_RATING,
    quote:
      "Ordered a laptop on Tuesday and it was at my desk Thursday morning, sealed and with the warranty card in the box. The price beat every other shop I checked.",
    publishedAt: "2024-01-24",
    publishedLabel: "Jan 24, 2024",
  },
  {
    id: "nusrat-jahan",
    reviewer: {
      name: "Nusrat Jahan",
      role: "Product Designer at Pathao",
      avatar: REVIEWER_AVATAR,
    },
    rating: MAX_RATING,
    quote:
      "I have bought three phones here for my family now. Genuine stock, real invoices, and support that actually picks up when you call them.",
    publishedAt: "2024-02-08",
    publishedLabel: "Feb 8, 2024",
  },
  {
    id: "arif-hossain",
    reviewer: {
      name: "Arif Hossain",
      role: "Founder at Bytecraft",
      avatar: REVIEWER_AVATAR,
    },
    rating: 4,
    quote:
      "Great range and honest pricing on components. Delivery to Chattogram took a day longer than promised, but the packaging was solid and nothing was damaged.",
    publishedAt: "2024-02-27",
    publishedLabel: "Feb 27, 2024",
  },
  {
    id: "meera-rahman",
    reviewer: {
      name: "Meera Rahman",
      role: "Engineering Lead at Shohoz",
      avatar: REVIEWER_AVATAR,
    },
    rating: MAX_RATING,
    quote:
      "The return went through without an argument. I sent back a pair of earbuds that would not pair and had a replacement in four days.",
    publishedAt: "2024-03-15",
    publishedLabel: "Mar 15, 2024",
  },
];

export const mockTestimonials: TestimonialsContent = { testimonials };
