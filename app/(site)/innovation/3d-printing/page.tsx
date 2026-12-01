import type { Metadata } from "next";
import Link from "next/link";
import {
  Box,
  Layers,
  Printer,
  PencilRuler,
  Cog,
  Boxes,
  Lightbulb,
  Wrench,
  Rocket,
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
  title: "3D Printing & Digital Fabrication | Innovation | New Generation Academy",
  description:
    "In NGA's maker laboratory, students turn drawings into objects — modelling in CAD, slicing, printing and iterating real prototypes that feed robotics and engineering projects.",
};

const skills = [
  {
    icon: Box,
    title: "3D modelling & CAD",
    blurb:
      "Students learn to think in three dimensions — sketching parts, setting measurements and shaping a digital model with care before a single gram of material is used.",
  },
  {
    icon: Layers,
    title: "Slicing & print prep",
    blurb:
      "A good model still needs good preparation. Pupils slice their designs, plan supports and layer heights, and learn how small choices shape a clean, strong print.",
  },
  {
    icon: Printer,
    title: "FDM printing",
    blurb:
      "Watching a flat drawing rise layer by layer never loses its wonder. Children learn to run the machines patiently, reading each print and tending it to the finish.",
  },
  {
    icon: Boxes,
    title: "Iterating prototypes",
    blurb:
      "The first version is rarely the last. Students measure, test and refine — treating each attempt as a lesson rather than a failure, and trying again with humility.",
  },
  {
    icon: Cog,
    title: "Parts for robotics",
    blurb:
      "Printed brackets, mounts and custom housings give robotics and engineering builds the exact pieces they need — design and making feeding one another.",
  },
  {
    icon: PencilRuler,
    title: "Design for manufacture",
    blurb:
      "Pupils discover why a part is shaped the way it is — designing with tolerances, strength and the realities of the machine in mind, not just the screen.",
  },
];

const workflow = [
  {
    step: "Sketch & model",
    body: "Every object begins as an idea on paper, then a model on screen — pupils define its form and dimensions in CAD.",
  },
  {
    step: "Slice & print",
    body: "The model is sliced into layers the printer understands, then built up patiently, one fine pass at a time.",
  },
  {
    step: "Test & refine",
    body: "Students measure, fit and stress their part, then return to the design to make the next version better.",
  },
];

export default function ThreeDPrintingPage() {
  return (
    <>
      <PageHero
        overline="Innovation · 3D Printing"
        title="From idea to object"
        description="In our maker laboratory, a sketch becomes a model, a model becomes a print, and a print becomes a part children can hold in their hands — and improve."
        image="/images/lab-main.jpg"
        imageAlt="Inside the NGA maker laboratory"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />

      {/* 2 — Lead intro */}
      <Section tone="default" space="lg">
        <Container width="narrow">
          <Reveal>
            <Overline className="mb-5">Digital fabrication</Overline>
            <h2 className="text-display-sm text-balance font-display text-foreground md:text-display-md">
              Turning designs into things you can hold
            </h2>
            <div className="mt-6 space-y-5 text-lead text-pretty text-muted-foreground">
              <p>
                3D printing is where imagination meets the workbench. At New
                Generation Academy, students do not simply study how objects are
                made — they make them. A drawing becomes a digital model; a model
                becomes a physical prototype; and a prototype becomes the seed of
                something better.
              </p>
              <p>
                This kind of making is quietly formative. It asks children to
                plan before they act, to measure honestly, and to keep going when
                a first attempt does not fit. We see in it a small picture of
                good work itself — patient, careful and offered with diligence,
                using our gifts to serve and to build.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3 — Skills grid */}
      <Section tone="muted" space="lg">
        <Container>
          <SectionHeader
            overline="In the lab"
            title="What students learn"
            description="Each printed part draws together several skills at once — the same loop of design, making and refinement that engineers and designers rely on every day."
          />
          <Reveal
            stagger
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {skills.map((s) => {
              const Icon = s.icon;
              return (
                <RevealChild
                  key={s.title}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-colors hover:border-border-strong"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-pretty text-muted-foreground">
                    {s.blurb}
                  </p>
                </RevealChild>
              );
            })}
          </Reveal>
        </Container>
      </Section>

      {/* 4 — Alternating image + text: the prototyping workflow */}
      <Section tone="default" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ImagePlate
                ratio="landscape"
                label="The prototyping loop"
                seed={2}
                className="shadow-xl"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline className="mb-5 text-accent-strong">
                The workflow
              </Overline>
              <h2 className="text-display-sm text-balance font-display text-foreground">
                One loop, repeated until it is right
              </h2>
              <div className="mt-6 space-y-5 text-pretty text-muted-foreground">
                <p>
                  In the maker laboratory, every project follows the same honest
                  rhythm. Students design, print and test — then look hard at
                  what they have made and begin again. Rapid prototyping lets
                  them hold an idea within hours, not weeks, and learn from it
                  while it is still fresh.
                </p>
                <p>
                  Failing well is part of the craft. A print that warps or a part
                  that does not fit is not the end of the road but the start of
                  the next, better version — and a chance to practise patience
                  and perseverance together.
                </p>
              </div>
              <ol className="mt-8 space-y-4">
                {workflow.map((w, i) => (
                  <li key={w.step} className="flex gap-4">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-100 font-display text-sm font-semibold text-navy-800">
                      {i + 1}
                    </span>
                    <p className="text-pretty text-muted-foreground">
                      <span className="font-semibold text-foreground">
                        {w.step}.
                      </span>{" "}
                      {w.body}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 5 — Deep band: bringing ideas to life */}
      <Section tone="deep" space="lg" className="overflow-hidden">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Overline className="mb-5 text-gold-400">
                Bringing ideas to life
              </Overline>
              <h2 className="text-display-sm text-balance font-display font-bold leading-[1.05] text-white md:text-display-md">
                The parts that make bigger things possible
              </h2>
              <p className="mt-6 max-w-xl text-lead text-pretty text-white/70">
                3D printing rarely stands alone. The brackets, mounts and custom
                pieces our students design feed directly into their robotics and
                engineering work — letting a team make exactly the part a build
                needs, rather than settling for what is on the shelf.
              </p>
              <p className="mt-4 max-w-xl text-pretty text-white/60">
                That connection is the point. Design teaches making, making
                teaches design, and both serve the larger projects our students
                are dreaming up together.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-1.5 text-sm font-medium text-gold-400">
                  <Wrench className="size-4" aria-hidden /> Custom parts
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-1.5 text-sm font-medium text-gold-400">
                  <Lightbulb className="size-4" aria-hidden /> Rapid prototyping
                </span>
              </div>
              <div className="mt-8">
                <Button asChild variant="accent" size="lg" withArrow>
                  <Link href="/innovation/projects">
                    See student projects
                  </Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <ImagePlate
                ratio="portrait"
                label="Made in the lab"
                seed={4}
                className="shadow-2xl"
              >
                <Rocket
                  className="absolute right-6 top-6 size-8 text-white/20"
                  aria-hidden
                />
              </ImagePlate>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 6 — Closing CTA */}
      <CTASection
        title="Raise a designer, a maker, a problem-solver"
        description="Come and see the maker laboratory for yourself, and discover how digital fabrication shapes patient, inventive children at New Generation Academy."
      />
    </>
  );
}
