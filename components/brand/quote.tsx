import type { Testimonial } from "@/content/types";
import { cn } from "@/lib/utils";

export function Quote({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <figure className={cn("flex flex-col", className)}>
      <span
        aria-hidden
        className="font-display text-6xl leading-none text-accent"
      >
        &ldquo;
      </span>
      <blockquote className="mt-2 text-balance font-display text-2xl font-light leading-snug text-foreground sm:text-3xl">
        {testimonial.quote}
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-4">
        <span
          aria-hidden
          className="grid size-11 place-items-center rounded-full bg-primary text-sm font-medium text-primary-foreground"
        >
          {testimonial.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)}
        </span>
        <span className="flex flex-col">
          <span className="font-medium text-foreground">{testimonial.name}</span>
          <span className="text-sm text-muted-foreground">{testimonial.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
