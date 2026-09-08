import Image from "next/image";
import Link from "next/link";
import { CategoryBadge } from "@/templates/first/components/latestblogs/CategoryBadge";
import { ReadMoreCue } from "@/templates/first/components/latestblogs/ReadMoreCue";
import type { BlogPost } from '@/templates/first/types';

export interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="relative flex h-full min-h-[390px] w-full flex-col rounded-xl border-[0.5px] border-line/40 bg-surface shadow-card transition-colors hover:border-line">

      <div className="relative h-[181.76px] w-full shrink-0">
        <Image
          src={post.image.src}
          alt=""
          fill
          sizes="(min-width: 1280px) 282px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="rounded-t-[6.378px] object-cover"
        />
      </div>

      <div className="flex min-h-[208.24px] w-full flex-1 flex-col justify-center gap-3 px-4 py-2.5">
        <div className="flex w-full items-center justify-between gap-2">
          <CategoryBadge label={post.category.label} />
          <time
            dateTime={post.publishedAt}
            className="text-right text-xs whitespace-nowrap text-ink-70"
          >
            {post.publishedLabel}
          </time>
        </div>

        <h3 className="text-base font-bold text-ink-title">
          <Link
            href={post.href}
            className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-offset-2 after:focus-visible:outline-brand"
          >
            {post.title}
          </Link>
        </h3>

        <div className="flex w-full flex-col items-end gap-2">

          <p className="line-clamp-3 w-full text-xs text-ink-70">
            {post.excerpt}
          </p>
          <ReadMoreCue />
        </div>
      </div>
    </article>
  );
}
