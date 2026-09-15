export interface AboutHeroData {
  title: string;
  titleHighlight?: string;
  paragraphs: string[];
  mainImage: string;
  mainImageAlt?: string;
  thumbnails: string[];
  thumbnailAlts?: string[];
}

export interface AboutProvideItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
}

export interface AboutProvidesData {
  title: string;
  titleHighlight?: string;
  items: AboutProvideItem[];
}

export interface AboutPillarItem {
  id: string;
  title: string;
  description: string;
}

export interface AboutPerformanceData {
  badge: string;
  headline: string;
  headlineHighlight?: string;
  paragraphs: string[];
  images: string[];
  imageAlts?: string[];
  pillars: AboutPillarItem[];
}

export interface AboutStatItem {
  id: string;
  value: number;
  suffix?: string;
  label: string;
}

export interface AboutStatsData {
  backgroundImage: string;
  backgroundAlt?: string;
  items: AboutStatItem[];
}

export interface AboutSocialLink {
  platform: string;
  url: string;
}

export interface AboutTeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt?: string;
  socials: AboutSocialLink[];
}

export interface AboutTeamSectionData {
  badge: string;
  headline: string;
  headlineHighlight?: string;
  paragraphs: string[];
  members: AboutTeamMember[];
}

export interface AboutPageData {
  hero: AboutHeroData;
  provides: AboutProvidesData;
  performance: AboutPerformanceData;
  stats: AboutStatsData;
  team: AboutTeamSectionData;
}
