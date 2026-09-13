import { resource } from "@/lib/api/resource";
import type { BlogsData } from "@/templates/second/types/blogs";
import { BLOGS_DATA } from "@/templates/second/lib/mock/blogs";

export async function getBlogsData(): Promise<BlogsData> {
  return resource<BlogsData>("/sections/blogs", BLOGS_DATA, {
    validate: (data) => Array.isArray(data.posts),
  });
}
