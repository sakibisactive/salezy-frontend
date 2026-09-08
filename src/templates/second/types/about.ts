export interface AboutHeroData {
  title: string;
  paragraphs: string[];
  mainImage: string;
  thumbnails: string[];
}

export interface AboutProvideItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
}

export interface AboutPillarItem {
  id: string;
  title: string;
  description: string;
}

export interface AboutPerformanceData {
  badge: string;
  headline: string;
  paragraphs: string[];
  images: string[];
  pillars: AboutPillarItem[];
}

export interface AboutStatItem {
  id: string;
  number: string;
  label: string;
}

export interface AboutSocialLink {
  platform: "facebook" | "twitter" | "instagram" | "youtube";
  url: string;
}

export interface AboutTeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  socials: AboutSocialLink[];
}

export interface AboutTeamSectionData {
  badge: string;
  headline: string;
  paragraphs: string[];
  members: AboutTeamMember[];
}

export interface AboutPageData {
  hero: AboutHeroData;
  provides: AboutProvideItem[];
  performance: AboutPerformanceData;
  stats: AboutStatItem[];
  team: AboutTeamSectionData;
}
