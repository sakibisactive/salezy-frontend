import { TestimonialCard } from "@/templates/first/components/testimonials/TestimonialCard";
import { SectionHeading } from "@/templates/first/components/ui/SectionHeading";
import { getTestimonials } from "@/templates/first/lib/api/testimonialsApi";
import { TESTIMONIALS_HEADING } from "@/templates/first/lib/constants";
import type { TestimonialsContent } from "@/templates/first/types";

interface TestimonialsProps {
  data?: TestimonialsContent;
}

const HEADING_ID = "testimonials";

export async function Testimonials({ data }: TestimonialsProps = {}) {
  const content = data ?? (await getTestimonials());
  const { testimonials } = content;
  if (!testimonials.length) return null;

  return (
    <section aria-labelledby={HEADING_ID} className="w-full bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 xl:px-0 xl:py-8">
        <div className="flex w-full flex-col items-start gap-8">
          <SectionHeading id={HEADING_ID} title={content.heading ?? TESTIMONIALS_HEADING} />

          <ul className="grid w-full grid-cols-1 gap-6 py-3 -my-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {testimonials.map((testimonial) => (
              <li key={testimonial.id} className="flex">
                <TestimonialCard testimonial={testimonial} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
