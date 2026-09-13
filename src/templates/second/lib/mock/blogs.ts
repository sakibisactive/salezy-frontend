import type { BlogPost, BlogsData } from "@/templates/second/types/blogs";
import { routes } from "@/config/routes";

const AUTHORS = [
  { name: "Brian Clark", avatar: "/second/images/blogs/avatar-brian-clark.png" },
  { name: "Nadia Hassan", avatar: "/second/images/blogs/avatar-brian-clark.png" },
  { name: "Oliver Reid", avatar: "/second/images/blogs/avatar-brian-clark.png" },
] as const;

const IMAGES = [
  "/second/images/blogs/best-cameras-low-light.png",
  "/second/images/blogs/jackery-explorer-300d.png",
  "/second/images/blogs/pixel-11-series.png",
  "/second/images/blogs/ugreen-magflow.png",
] as const;

interface Seed {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  date: string;
  tags: string[];
}

const SEEDS: Seed[] = [
  {
    id: "best-cameras-low-light-2026",
    title: "The 6 Best Cameras For Low Light of 2026",
    excerpt:
      "Generally speaking, the bigger the sensor, the better for low-light photography. A full-frame sensor is a no-brainer after dark, but your mileage varies enormously with the lens you pair it with.",
    category: "Cameras",
    readMinutes: 9,
    date: "Jan 16, 2026",
    tags: ["cameras", "photography", "buying-guide"],
  },
  {
    id: "jackery-explorer-300d",
    title: "Jackery Explorer 300D Reviewed",
    excerpt:
      "A grab-and-go power station for unexpected cuts. We ran it through a week of outages to see what it really sustains.",
    category: "Accessories",
    readMinutes: 6,
    date: "Jan 16, 2026",
    tags: ["power", "accessories", "review"],
  },
  {
    id: "pixel-11-series-first-look",
    title: "Pixel 11 Series: First Look",
    excerpt:
      "Google's latest leans hard on computational photography. Here is what changed in the camera stack and whether it shows.",
    category: "Phones",
    readMinutes: 7,
    date: "Feb 03, 2026",
    tags: ["phones", "google", "first-look"],
  },
  {
    id: "ugreen-magflow-magsafe",
    title: "Ugreen MagFlow and the State of MagSafe",
    excerpt:
      "Third-party magnetic chargers have quietly caught up. We measured heat, throughput and hold strength across six of them.",
    category: "Accessories",
    readMinutes: 5,
    date: "Feb 18, 2026",
    tags: ["charging", "magsafe", "accessories"],
  },
  {
    id: "laptop-buying-guide-2026",
    title: "How To Choose A Laptop In 2026",
    excerpt:
      "Chip generation matters less than it used to. Memory bandwidth, panel quality and thermals are where the real differences now sit.",
    category: "Computers",
    readMinutes: 11,
    date: "Mar 04, 2026",
    tags: ["laptops", "buying-guide", "computers"],
  },
  {
    id: "anc-headphones-compared",
    title: "Noise Cancelling Compared: Six Flagships",
    excerpt:
      "We tested cancellation depth against aircraft, office and street noise profiles. The rankings are not what the spec sheets suggest.",
    category: "Audio",
    readMinutes: 8,
    date: "Mar 22, 2026",
    tags: ["audio", "headphones", "comparison"],
  },
  {
    id: "smart-watch-battery-truth",
    title: "The Truth About Smart Watch Battery Claims",
    excerpt:
      "Manufacturer figures assume features you will almost certainly turn on. Here is what a realistic day of use actually costs.",
    category: "Wearables",
    readMinutes: 6,
    date: "Apr 09, 2026",
    tags: ["wearables", "battery", "analysis"],
  },
  {
    id: "console-vs-handheld-2026",
    title: "Console or Handheld PC? A Practical Comparison",
    excerpt:
      "Handhelds have closed the performance gap, but library, battery and ergonomics still separate them. We break down who each suits.",
    category: "Gaming",
    readMinutes: 10,
    date: "Apr 27, 2026",
    tags: ["gaming", "handheld", "comparison"],
  },
  {
    id: "home-network-upgrade",
    title: "Upgrading Your Home Network Without Overspending",
    excerpt:
      "Wi-Fi 7 is not the upgrade most homes need first. Placement, backhaul and channel width usually matter more than the standard.",
    category: "Networking",
    readMinutes: 7,
    date: "May 15, 2026",
    tags: ["networking", "wifi", "guide"],
  },
  {
    id: "protecting-your-tech-warranty",
    title: "What Your Tech Warranty Actually Covers",
    excerpt:
      "Accidental damage, water ingress and battery wear are treated very differently across manufacturers. A plain-language breakdown.",
    category: "Guides",
    readMinutes: 5,
    date: "Jun 02, 2026",
    tags: ["warranty", "guide", "consumer"],
  },
];

const posts: BlogPost[] = SEEDS.map((seed, index) => {
  const author = AUTHORS[index % AUTHORS.length];
  return {
    id: seed.id,
    title: seed.title,
    excerpt: seed.excerpt,
    imageSrc: IMAGES[index % IMAGES.length],
    imageAlt: seed.title,
    authorName: author.name,
    authorAvatarSrc: author.avatar,
    authorAvatarAlt: author.name,
    date: seed.date,
    href: `${routes.blog}/${seed.id}`,
    featured: index === 0,
    category: seed.category,
    readMinutes: seed.readMinutes,
    tags: seed.tags,
  };
});

export const BLOGS_DATA: BlogsData = {
  eyebrow: "Blogs",
  heading: "LATEST BLOGS",
  ctaLabel: "View All",
  ctaHref: routes.blog,
  posts,
};
