import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/templates/second/types/blogs";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  if (post.featured) {
    return (
      <Link
        href={post.href}
        className="flex w-full flex-col overflow-hidden rounded-xl border border-border/40 bg-surface shadow-[0_4px_12px_rgba(0,0,0,0.05)] lg:flex-1"
      >
        <div className="relative aspect-[691/396] w-full shrink-0">
          <Image src={post.imageSrc} alt={post.imageAlt} fill sizes="(max-width: 1023px) 100vw, 691px" className="object-cover" />
        </div>
        <div className="flex flex-col gap-4 p-5 sm:gap-6 sm:p-8">
          <h3 className="line-clamp-2 text-xl font-semibold text-ink sm:text-[32px] sm:leading-[39px]">
            {post.title}
          </h3>
          <p className="line-clamp-3 text-base leading-6 text-muted">{post.excerpt}</p>
          <div className="h-px w-full bg-surface-alt" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-ink">{post.authorName}</span>
            <span className="text-sm font-semibold text-subtle">{post.date}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={post.href}
      className="flex h-auto w-full flex-col overflow-hidden rounded-xl border border-border/40 bg-surface shadow-[0_4px_12px_rgba(0,0,0,0.05)] sm:h-[219px] sm:flex-row lg:h-auto lg:min-h-[219px] lg:flex-1"
    >
      <div className="relative aspect-[226/219] w-full shrink-0 sm:h-full sm:w-[226px]">
        <Image src={post.imageSrc} alt={post.imageAlt} fill sizes="(max-width: 639px) 100vw, 226px" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-4 p-4 sm:p-6">
        <div className="flex flex-col gap-1">
          <h3 className="line-clamp-2 text-lg font-bold text-ink">{post.title}</h3>
          <p className="line-clamp-3 text-sm text-body">{post.excerpt}</p>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-ink">{post.authorName}</span>
          <span className="font-semibold text-subtle">{post.date}</span>
        </div>
      </div>
    </Link>
  );
}
