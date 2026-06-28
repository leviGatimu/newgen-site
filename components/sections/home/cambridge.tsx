import Link from "next/link";
import { Check } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { ImagePlate } from "@/components/brand/image-plate";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const points = [
  "Internationally benchmarked Cambridge curriculum",
  "Recognised by universities worldwide",
  "Specialist subject teaching in small classes",
  "A balance of knowledge, skills and understanding",
];

export function Cambridge() {
  return (
    <Section tone="default">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-last lg:order-first">
            <ImagePlate
              ratio="portrait"
              seed={2}
              parallax
              src="/images/assets/asset11.jpg"
              alt="A student learning at New Generation Academy"
              label="In the classroom"
            />
            {/* Floating curriculum chip */}
            <div className="absolute -right-4 bottom-8 max-w-[15rem] rounded-xl border border-border bg-surface p-5 shadow-lg lg:-right-10">
              <p className="overline text-accent-strong">Cambridge Pathway</p>
              <p className="mt-2 font-display text-lg font-bold leading-snug text-foreground">
                Nursery through Secondary
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <Overline>The Cambridge Pathway</Overline>
            <h2 className="mt-6 text-balance font-display text-display-sm font-medium leading-[1.08] text-foreground md:text-display-md">
              A globally recognised education, rooted in Kigali
            </h2>
            <p className="mt-6 text-lead text-pretty text-muted-foreground">
              We follow the Cambridge curriculum from Nursery through Secondary —
              an internationally recognised programme trusted by leading
              universities and tailored to each learner.
            </p>
            <ul className="mt-8 flex flex-col gap-3.5">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-700">
                    <Check className="size-3" />
                  </span>
                  <span className="text-foreground/90">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button asChild variant="primary" withArrow>
                <Link href="/academics/cambridge">Explore the curriculum</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
