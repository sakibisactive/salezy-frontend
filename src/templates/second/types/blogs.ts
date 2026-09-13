export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  authorName: string;
  authorAvatarSrc: string;
  authorAvatarAlt: string;
  date: string;
  href: string;
  featured: boolean;
  /** Optional taxonomy and reading metadata, rendered when present. */
  category?: string;
  readMinutes?: number;
  tags?: string[];
}

export interface BlogsData {
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  posts: BlogPost[];
}
