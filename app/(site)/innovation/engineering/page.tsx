import type { Metadata } from "next";
import Link from "next/link";
import {
  PencilRuler,
  Ruler,
  Cog,
  Hammer,
  Boxes,
  Target,
  Lightbulb,
  Wrench,
  ArrowRight,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Engineering · Innovation | New Generation Academy",
  description:
    "Engineering at NGA teaches students to design, make and solve — moving from problem to design to build to test in a hands-on maker laboratory, alongside the Cambridge curriculum.",
};

const areas = [
  {
    icon: Lightbulb,
    title: "Design thinking",
    blurb:
      "Every project begins with a real need. Students learn to observe carefully, frame the problem and sketch possibilities before a single part is cut.",
  },
  {
    icon: PencilRuler,
    title: "CAD & technical drawing",
    blurb:
      "From hand-drawn sketches to dimensioned digital models, students translate ideas into precise, buildable drawings that others can read and make.",
  },
  {
    icon: Cog,
    title: "Mechanical & structures",
    blurb:
      "Gears, linkages, joints and load paths — students explore how things move and hold together, testing the quiet logic behind every working machine.",
  },
  {
    icon: Hammer,
    title: "Prototyping in the maker lab",
    blurb:
      "Ideas become objects you can hold. In the maker laboratory, students cut, print, assemble and refine prototypes until the design earns its place.",
  },
  {
    icon: Wrench,
    title: "Materials & tools",
    blurb:
      "Choosing the right material and the right tool is its own discipline. Students build sound, safe habits and a feel for how things are properly made.",
  },
  {
    icon: Target,
    title: "Testing & iteration",
    blurb:
      "A first attempt is rarely the last. Students measure, learn from failure with humility, and improve — because good engineering is honest engineering.",
  },
];

export default function EngineeringPage() {
  return (
    <>
      <PageHero
        overline="Innovation · Engineering"
        title="Designing, making, solving"
        description="Engineering at NGA turns curiosity into capability. Students learn to move from a real problem to a working answer — designing with care, building with their hands and testing until it holds."
        image="/images/lab-main.jpg"
        imageAlt="Students working in the NGA maker laboratory"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />

      {/* 2 — Lead intro: the engineering design mindset */}
      <Section tone="default" space="lg">
        <Container width="narrow">
          <Reveal>
            <Overline className="mb-5">The design mindset</Overline>
            <h2 className="text-display-sm text-balance text-foreground md:text-display-md">
              Problem, design, build, test — and again.
            </h2>
            <div className="mt-6 space-y-5 text-lead text-pretty text-muted-foreground">
              <p>
                Engineering is less about a single flash of genius and more about
                a faithful loop. Students learn to understand a problem before
                solving it, to design before they build, and to test honestly so
                the next version is better than the last.
              </p>
              <p>
                Set within our Cambridge programme, this is a serious, hands-on
                discipline. We want young people who can think with their heads
                and work with their hands — stewarding their gifts to make things
                that genuinely serve their neighbours and community.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3 — Grid of engineering areas */}
      <Section tone="muted" space="lg">
        <Container>
          <SectionHeader
            overline="What students learn"
            title="The craft, broken into honest steps"
            description="Each strand of the programme builds a different muscle — and together they form an engineer who can carry an idea all the way to something that works."
          />
          <Reveal
            stagger
            as="ul"
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {areas.map((area) => {
              const Icon = area.icon;
              return (
                <RevealChild
                  as="li"
                  key={area.title}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-colors hover:border-border-strong"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-pretty text-muted-foreground">
                    {area.blurb}
                  </p>
                </RevealChild>
              );
            })}
          </Reveal>
        </Container>
      </Section>

      {/* 4 — Alternating image + text: hands-on making */}
      <Section tone="default" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <ImagePlate
                src="/images/lab-small.jpg"
                alt="Inside the NGA robotic maker laboratory"
                ratio="portrait"
                label="The maker laboratory"
                parallax
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline className="mb-5">Hands-on making</Overline>
              <h2 className="text-display-sm text-balance text-foreground md:text-display-md">
                A real workshop, not a worksheet
              </h2>
              <div className="mt-6 space-y-5 text-pretty text-muted-foreground">
                <p>
                  NGA is home to a robotic maker laboratory — built in
                  partnership with the Ministry of ICT and GIZ — where the
                  engineering programme comes alive. It is a place to measure
                  twice, cut once, and learn what a drawing can never quite tell
                  you.
                </p>
                <p>
                  Here students prototype, assemble and refine their designs,
                  working through the small frustrations and quiet satisfactions
                  of making something real. The lab rewards patience, precision
                  and the courage to try again.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="lg:order-2">
              <ImagePlate
                ratio="portrait"
                label="From sketch to prototype"
                seed={3}
              />
            </Reveal>
            <Reveal delay={0.08} className="lg:order-1">
              <Overline className="mb-5">A culture of craft</Overline>
              <h2 className="text-display-sm text-balance text-foreground md:text-display-md">
                Care in the small things
              </h2>
              <div className="mt-6 space-y-5 text-pretty text-muted-foreground">
                <p>
                  Good engineering shows up in the details — a clean joint, a
                  tidy bench, a tolerance respected. Students learn that
                  excellence and integrity belong together, and that how we work
                  matters as much as what we build.
                </p>
                <p>
                  Projects are shared, critiqued kindly and improved together.
                  The aim is not only competent engineers, but generous ones who
                  lift the people working beside them.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 5 — Deep band: engineering for real-world problems in Rwanda */}
      <Section tone="deep" space="lg" className="grain overflow-hidden">
        <Container width="narrow" className="relative text-center">
          <Reveal>
            <Overline className="mb-5 justify-center text-gold-400">
              Engineering with purpose
            </Overline>
            <h2 className="text-display-sm text-balance font-display font-bold text-white md:text-display-md">
              Solving problems that matter in Rwanda
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lead text-pretty text-white/70">
              The best brief comes from the world around us. Our students are
              encouraged to look at their own communities — at water, energy,
              farming, mobility and everyday life — and to ask how thoughtful
              design might help. Engineering, done well, is love made practical.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button asChild variant="accent" size="lg" withArrow>
                <Link href="/innovation/projects">See student projects</Link>
              </Button>
              <Button asChild variant="onDark" size="lg">
                <Link href="/innovation">
                  Explore innovation
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
            </div>
          </Reveal>
          <Reveal stagger as="ul" className="mt-14 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: Ruler,
                label: "Designed locally",
                text: "Briefs rooted in real Rwandan contexts and needs.",
              },
              {
                icon: Boxes,
                label: "Built by hand",
                text: "Prototyped and tested in our maker laboratory.",
              },
              {
                icon: Target,
                label: "Made to serve",
                text: "Work measured by the good it does for others.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <RevealChild
                  as="li"
                  key={item.label}
                  className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 text-left backdrop-blur-sm"
                >
                  <Icon className="size-6 text-gold-400" aria-hidden />
                  <p className="mt-4 font-display text-lg font-semibold text-white">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm text-pretty text-white/65">
                    {item.text}
                  </p>
                </RevealChild>
              );
            })}
          </Reveal>
        </Container>
      </Section>

      {/* 6 — Closing CTA */}
      <CTASection
        title="Come and build with us"
        description="If your child loves to make, take apart and put back together, NGA gives that instinct a serious home — shaped by faith, craft and curiosity."
      />
    </>
  );
}
