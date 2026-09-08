import { resolveMock } from "@/templates/first/lib/api/client";
import { mockLatestBlogs } from "@/templates/first/lib/mock/blogs";
import type { LatestBlogsContent } from '@/templates/first/types';

export async function getLatestBlogs(): Promise<LatestBlogsContent> {

  return resolveMock(mockLatestBlogs);
}
