import { getTestimonials } from "@/lib/data/public";
import { TestimonialsCarousel } from "./testimonials-carousel";

/** Server wrapper: reads active testimonials, renders nothing when there are none. */
export async function Testimonials() {
  const testimonials = await getTestimonials();
  if (testimonials.length === 0) return null;
  return <TestimonialsCarousel testimonials={testimonials} />;
}
