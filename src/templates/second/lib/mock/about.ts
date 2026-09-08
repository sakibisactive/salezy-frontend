import type { AboutPageData } from "@/templates/second/types/about";

export const initialAboutPageData: AboutPageData = {
  hero: {
    title: "Welcome to Salezy",
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate id est laborum.",
      "Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt.",
      "Quis commodo odio aenean sed adipiscing. Turpis massa tincidunt dui ut ornare lectus. Auctor elit sed vulputate mi sit amet. Commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    ],
    mainImage: "/second/images/about/about-hero-main.png",
    thumbnails: [
      "/second/images/about/about-thumb-3.png",
      "/second/images/about/about-thumb-1.png",
      "/second/images/about/about-thumb-2.png",
      "/second/images/about/performance-1.png",
      "/second/images/about/performance-2.png",
      "/second/images/about/team-1.png",
    ],
  },
  provides: [
    {
      id: "prov-1",
      icon: "/second/icons/about/provide-icon-1.svg",
      title: "Best Prices & Offers",
      description:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form",
      linkText: "Read more",
      href: "#",
    },
    {
      id: "prov-2",
      icon: "/second/icons/about/provide-icon-2.svg",
      title: "Wide Assortment",
      description:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form",
      linkText: "Read more",
      href: "#",
    },
    {
      id: "prov-3",
      icon: "/second/icons/about/provide-icon-3.svg",
      title: "Free Delivery",
      description:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form",
      linkText: "Read more",
      href: "#",
    },
    {
      id: "prov-4",
      icon: "/second/icons/about/provide-icon-4.svg",
      title: "Easy Returns",
      description:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form",
      linkText: "Read more",
      href: "#",
    },
    {
      id: "prov-5",
      icon: "/second/icons/about/provide-icon-5.svg",
      title: "100% Satisfaction",
      description:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form",
      linkText: "Read more",
      href: "#",
    },
    {
      id: "prov-6",
      icon: "/second/icons/about/provide-icon-6.svg",
      title: "Great Daily Deal",
      description:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form",
      linkText: "Read more",
      href: "#",
    },
  ],
  performance: {
    badge: "Our Performance",
    headline: "Your Partner for e-commerce salezy solution",
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididuntut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre.Donec vitae sapien ut libero venenatis faucibus.",
    ],
    images: [
      "/second/images/about/performance-1.png",
      "/second/images/about/performance-2.png",
    ],
    pillars: [
      {
        id: "pillar-1",
        title: "Who we are",
        description:
          "Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre.Donec vitae sapien ut libero venenatis faucibus.",
      },
      {
        id: "pillar-2",
        title: "Our history",
        description:
          "Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre.Donec vitae sapien ut libero venenatis faucibus.",
      },
      {
        id: "pillar-3",
        title: "Our mission",
        description:
          "Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre.Donec vitae sapien ut libero venenatis faucibus.",
      },
    ],
  },
  stats: [
    { id: "stat-1", number: "10+", label: "Glorious years" },
    { id: "stat-2", number: "18K+", label: "Happy clients" },
    { id: "stat-3", number: "50K+", label: "Projects complete" },
    { id: "stat-4", number: "200+", label: "Team advisor" },
    { id: "stat-5", number: "100K+", label: "Products Sale" },
  ],
  team: {
    badge: "Our Team",
    headline: "Meet Our Expert Team",
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididuntut labore et dolore",
      "Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre.Donec vitae sapien ut libero venenatis faucibus.",
    ],
    members: [
      {
        id: "member-1",
        name: "H. Merinda",
        role: "CEO & Co-Founder",
        image: "/second/images/about/team-1.png",
        socials: [
          { platform: "facebook", url: "https://facebook.com" },
          { platform: "twitter", url: "https://twitter.com" },
          { platform: "instagram", url: "https://instagram.com" },
          { platform: "youtube", url: "https://youtube.com" },
        ],
      },
      {
        id: "member-2",
        name: "Dilan Specter",
        role: "Head Engineer",
        image: "/second/images/about/team-2.png",
        socials: [
          { platform: "facebook", url: "https://facebook.com" },
          { platform: "twitter", url: "https://twitter.com" },
          { platform: "instagram", url: "https://instagram.com" },
          { platform: "youtube", url: "https://youtube.com" },
        ],
      },
    ],
  },
};
