import type { Review, ReviewsData } from "@/templates/second/types/reviews";
import { siteConfig } from "@/config/site";

const AVATAR = "/second/images/reviews/avatar-ashley-cooper.png";

/**
 * Customer reviews shown in the home-page and listing carousels.
 * Deliberately varied in author, rating and subject so the carousel,
 * star rendering and truncation are all exercised by the mock data.
 */
const ENTRIES: Omit<Review, "authorAvatarSrc" | "authorAvatarAlt">[] = [
  {
    id: "review-1",
    quote: `Ordered a gaming laptop from ${siteConfig.name} and received it the next day. The product was original, well-packed, and exactly as described.`,
    authorName: "Ashley Cooper",
    authorRole: "Verified Buyer",
    rating: 5,
    publishedAt: "2026-08-02",
    productSlug: "asus-rog-zephyrus-g14",
  },
  {
    id: "review-2",
    quote:
      "Great price, genuine accessories and very helpful customer support. This is my go-to shop for anything tech.",
    authorName: "Marcus Webb",
    authorRole: "Verified Buyer",
    rating: 5,
    publishedAt: "2026-07-21",
  },
  {
    id: "review-3",
    quote:
      "The ordering process was easy and delivery was quick. Very happy with my new monitor — colours look superb out of the box.",
    authorName: "Priya Nair",
    authorRole: "Verified Buyer",
    rating: 4,
    publishedAt: "2026-07-14",
  },
  {
    id: "review-4",
    quote:
      "Second phone I've bought here. Prices beat the high street and the warranty paperwork arrived with the order.",
    authorName: "Daniel Okafor",
    authorRole: "Returning Customer",
    rating: 5,
    publishedAt: "2026-06-30",
  },
  {
    id: "review-5",
    quote:
      "Delivery took a day longer than estimated, but support kept me updated the whole way and the headphones are excellent.",
    authorName: "Sofia Almeida",
    authorRole: "Verified Buyer",
    rating: 4,
    publishedAt: "2026-06-18",
  },
  {
    id: "review-6",
    quote:
      "Ordered a camera for a weekend shoot and it arrived charged and ready. Packaging was genuinely well thought out.",
    authorName: "Hiroshi Tanaka",
    authorRole: "Photographer",
    rating: 5,
    publishedAt: "2026-06-05",
  },
  {
    id: "review-7",
    quote:
      "Good selection of smart watches and the comparison details on each product page made the choice straightforward.",
    authorName: "Elena Petrova",
    authorRole: "Verified Buyer",
    rating: 4,
    publishedAt: "2026-05-27",
  },
  {
    id: "review-8",
    quote:
      "Returned a keyboard that wasn't right for me. The process was painless and the refund landed in three days.",
    authorName: "James Whitfield",
    authorRole: "Verified Buyer",
    rating: 5,
    publishedAt: "2026-05-11",
  },
  {
    id: "review-9",
    quote:
      "Solid prices on accessories. I do wish more items showed stock counts up front, but nothing I ordered was delayed.",
    authorName: "Amara Diallo",
    authorRole: "Verified Buyer",
    rating: 4,
    publishedAt: "2026-04-29",
  },
  {
    id: "review-10",
    quote:
      "Bought a console bundle as a gift. It arrived early, sealed, and the gift note I added was actually included.",
    authorName: "Liam Gallagher",
    authorRole: "Verified Buyer",
    rating: 5,
    publishedAt: "2026-04-16",
  },
  {
    id: "review-11",
    quote:
      "The filters made it easy to narrow down to exactly the spec I wanted. Checkout was three clicks. No complaints.",
    authorName: "Mei Lin",
    authorRole: "Verified Buyer",
    rating: 5,
    publishedAt: "2026-03-30",
  },
  {
    id: "review-12",
    quote:
      "Support answered a pre-purchase question within the hour, which is what convinced me to order here rather than elsewhere.",
    authorName: "Tobias Richter",
    authorRole: "Verified Buyer",
    rating: 5,
    publishedAt: "2026-03-12",
  },
];

export const REVIEWS_DATA: ReviewsData = {
  heading: "Our Customers Review",
  subheading: `See why shoppers trust ${siteConfig.name} for genuine tech products and dependable service.\nYour feedback inspires us`,
  reviews: ENTRIES.map((entry) => ({
    ...entry,
    authorAvatarSrc: AVATAR,
    authorAvatarAlt: entry.authorName,
  })),
};
