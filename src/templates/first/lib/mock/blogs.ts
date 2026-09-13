import { formatMoney } from "@/lib/format";
import type { BlogImage, BlogPost, LatestBlogsContent } from '@/templates/first/types';

const BLOG_COVER: BlogImage = {
  src: "/first/images/blog/robot-tablet.jpg",
  width: 703,
  height: 405,
};

const posts: BlogPost[] = [
  {
    id: "best-smartwatches-2026",
    title: "Best Smartwatches to Buy in Bangladesh in 2026",
    excerpt:
      "From fitness tracking to AMOLED displays, we break down the top smartwatches available right now — with prices that won't break the bank.",
    href: "/blog/best-smartwatches-2026",
    category: { id: "wearables", label: "Category" },
    publishedAt: "2024-01-24",
    publishedLabel: "Jan 24, 2024",
    image: BLOG_COVER,
  },
  {
    id: "budget-phones-worth-buying",
    title: "Six Budget Phones That Punch Well Above Their Price",
    excerpt:
      `Flagship features keep trickling down. These six handsets deliver fast charging, clean software and a camera you will actually use, all under ${formatMoney(25000, { currency: "BDT", decimals: false })}.`,
    href: "/blog/budget-phones-worth-buying",
    category: { id: "phones", label: "Phones" },
    publishedAt: "2024-02-11",
    publishedLabel: "Feb 11, 2024",
    image: BLOG_COVER,
  },
  {
    id: "laptop-buying-guide",
    title: "The Only Laptop Buying Guide You Will Need This Year",
    excerpt:
      "Ports, panels, thermals and battery life — what actually matters when you are choosing a machine for study, work or play, and what is pure marketing.",
    href: "/blog/laptop-buying-guide",
    category: { id: "computers", label: "Computers" },
    publishedAt: "2024-03-02",
    publishedLabel: "Mar 2, 2024",
    image: BLOG_COVER,
  },
  {
    id: "wireless-earbuds-tested",
    title: "We Tested 20 Wireless Earbuds so You Do Not Have To",
    excerpt:
      "Noise cancelling, comfort over long sessions and honest battery numbers, ranked — plus the three pairs we would happily buy with our own money.",
    href: "/blog/wireless-earbuds-tested",
    category: { id: "audio", label: "Audio" },
    publishedAt: "2024-03-19",
    publishedLabel: "Mar 19, 2024",
    image: BLOG_COVER,
  },
];

export const mockLatestBlogs: LatestBlogsContent = { posts };
