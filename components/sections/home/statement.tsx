import Link from "next/link";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { ImagePlate } from "@/components/brand/image-plate";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function Statement() {
  return (
    <Section tone="default" space="lg">
      <Container>
        {/* Meta rule */}
        <Reveal className="flex flex-col gap-4 border-t border-border-strong pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Overline>Welcome to New Generation Academy</Overline>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Transformative Education · Endless Opportunities
          </span>
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image composition */}
          <Reveal className="relative order-last lg:order-first">
            <div
              aria-hidden
              className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
            />
            <ImagePlate
              src="/images/nga/secondary.jpg"
              alt="New Generation Academy students in the classroom"
              ratio="landscape"
              parallax
              className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
              label="Our students"
            />
            {/* floating stat chip */}
            <div className="absolute -right-4 -top-5 hidden rounded-2xl border border-border bg-surface px-5 py-4 shadow-md sm:block">
              <p className="font-display text-xl font-bold text-primary">
                Nursery&nbsp;→&nbsp;Secondary
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                One continuous journey
              </p>
            </div>
          </Reveal>

          {/* Statement */}
          <Reveal delay={0.08}>
            <h2 className="text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-foreground md:text-display-md">
              We raise a{" "}
              <span className="text-primary">new generation</span> of thinkers,
              makers and leaders — grounded in{" "}
              <span className="text-accent-strong">character and faith.</span>
            </h2>
            <p className="mt-6 max-w-lg text-pretty text-lg text-muted-foreground">
              From their first day in Nursery to their final year of Secondary,
              our students follow a Cambridge curriculum while building real
              things in robotics, AI and engineering — learning to serve and
              transform the community around them.
            </p>
            <div className="mt-8">
              <Button asChild variant="primary" withArrow>
                <Link href="/about/story">Read our story</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
