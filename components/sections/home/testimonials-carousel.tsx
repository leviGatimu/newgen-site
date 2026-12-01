"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { Quote } from "@/components/brand/quote";
import type { Testimonial } from "@/content/types";

export function TestimonialsCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);

  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <Section tone="default">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <Overline>In their words</Overline>
          <div className="flex gap-2">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous testimonial"
              className="grid size-11 place-items-center rounded-full border border-border-strong text-foreground transition-colors hover:border-primary hover:bg-muted"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next testimonial"
              className="grid size-11 place-items-center rounded-full border border-border-strong text-foreground transition-colors hover:border-primary hover:bg-muted"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="min-w-0 shrink-0 grow-0 basis-full pr-0 md:basis-2/3 md:pr-12"
              >
                <Quote testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                selected === i ? "w-8 bg-accent" : "w-3 bg-border-strong"
              }`}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
