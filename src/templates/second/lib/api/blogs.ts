import type { BlogsData } from "@/templates/second/types/blogs";
import { BLOGS_DATA } from "@/templates/second/lib/mock/blogs";
export async function getBlogsData(): Promise<BlogsData> {
  return BLOGS_DATA;
}
