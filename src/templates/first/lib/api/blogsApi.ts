import { resource } from "@/lib/api/resource";
import { mockLatestBlogs } from "@/templates/first/lib/mock/blogs";
import type { LatestBlogsContent } from "@/templates/first/types";

export async function getLatestBlogs(): Promise<LatestBlogsContent> {
  return resource<LatestBlogsContent>("/sections/blogs", mockLatestBlogs, {
    validate: (data) => Array.isArray(data.posts),
  });
}
