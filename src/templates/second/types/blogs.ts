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
}

export interface BlogsData {
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  posts: BlogPost[];
}
