import { BlogCard } from "@/templates/first/components/latestblogs/BlogCard";
import { SectionHeading } from "@/templates/first/components/ui/SectionHeading";
import { getLatestBlogs } from "@/templates/first/lib/api/blogsApi";
import { LATEST_BLOGS_HEADING } from "@/templates/first/lib/constants";

const HEADING_ID = "latest-blogs";

export async function LatestBlogs() {
  const { posts } = await getLatestBlogs();

  return (
    <section aria-labelledby={HEADING_ID} className="w-full bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 xl:px-0 xl:py-8">
        <div className="flex w-full flex-col items-start gap-8">
          <SectionHeading id={HEADING_ID} title={LATEST_BLOGS_HEADING} />

          <ul className="grid w-full grid-cols-1 gap-6 py-3 -my-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {posts.map((post) => (
              <li key={post.id} className="flex">
                <BlogCard post={post} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
