import { resolveMock } from "@/templates/first/lib/api/client";
import { mockTestimonials } from "@/templates/first/lib/mock/testimonials";
import type { TestimonialsContent } from '@/templates/first/types';

export async function getTestimonials(): Promise<TestimonialsContent> {

  return resolveMock(mockTestimonials);
}
