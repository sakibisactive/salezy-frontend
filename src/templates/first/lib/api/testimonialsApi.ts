import { resource } from "@/lib/api/resource";
import { mockTestimonials } from "@/templates/first/lib/mock/testimonials";
import type { TestimonialsContent } from "@/templates/first/types";

export async function getTestimonials(): Promise<TestimonialsContent> {
  return resource<TestimonialsContent>("/sections/testimonials", mockTestimonials, {
    validate: (data) => Array.isArray(data.testimonials),
  });
}
