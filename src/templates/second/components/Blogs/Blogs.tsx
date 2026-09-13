import Link from "next/link";
import SectionHeader from "@/templates/second/components/ui/SectionHeader";
import { getBlogsData } from "@/templates/second/lib/api/blogs";
import type { BlogsData } from "@/templates/second/types/blogs";
import BlogCard from "./BlogCard";
import { ArrowCircleIcon } from "./icons";

interface BlogsProps {
  /** Inject data to reuse this section anywhere; omit to self-fetch. */
  data?: BlogsData;
  /** How many compact posts sit beside the featured one. */
  compactLimit?: number;
  className?: string;
}

export default async function Blogs({ data, compactLimit = 3, className = "" }: BlogsProps) {
  const { eyebrow, heading, ctaLabel, ctaHref, posts } = data ?? (await getBlogsData());
  if (!posts.length) return null;

  const featuredPost = posts.find((post) => post.featured) ?? posts[0];
  // The rail sits next to the featured card, so it is capped rather than
  // growing with however many posts the API returns.
  const compactPosts = posts
    .filter((post) => post.id !== featuredPost?.id)
    .slice(0, compactLimit);

  return (
    <section
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16 ${className}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader
          eyebrow={eyebrow}
          heading={heading}
          action={
            <Link
              href={ctaHref}
              className="tap-target flex items-center gap-2 rounded-full border border-brand px-3 py-1.5 text-sm font-medium text-brand hover:bg-brand hover:text-white"
            >
              {ctaLabel}
              <ArrowCircleIcon className="h-5 w-5" />
            </Link>
          }
        />

        <div className="flex flex-col gap-6 lg:flex-row">
          {featuredPost && <BlogCard post={featuredPost} />}
          {compactPosts.length > 0 && (
            <div className="flex w-full flex-col gap-6 lg:w-[485px] lg:shrink-0">
              {compactPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
