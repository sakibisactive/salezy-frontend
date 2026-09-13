export interface BlogImage {
  src: string;
  width: number;
  height: number;
}

export interface BlogCategory {
  id: string;
  label: string;
}

export interface BlogPost {
  id: string;
  title: string;

  excerpt: string;

  href: string;
  category: BlogCategory;

  publishedAt: string;

  publishedLabel: string;
  image: BlogImage;
}

export interface LatestBlogsContent {
  heading?: string;
  readMoreLabel?: string;
  posts: BlogPost[];
}
