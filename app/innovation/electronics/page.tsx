import type { Metadata } from "next";
import Link from "next/link";
import {
  CircuitBoard,
  Cpu,
  Zap,
  Plug,
  Battery,
  Lightbulb,
  Radio,
  Cog,
  Wrench,
  Layers,
  Bot,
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
  title: "Electronics & Embedded Systems | Innovation | New Generation Academy",
  description:
    "From circuits to embedded systems. At New Generation Academy, students learn the electronics that underpin robotics — breadboarding, microcontrollers, sensors and firmware — in a hands-on robotic maker laboratory.",
};

const topics = [
  {
    icon: CircuitBoard,
    title: "Circuit fundamentals",
    blurb:
      "Voltage, current and resistance stop being abstractions and become something students can measure, predict and reason about with their own hands.",
  },
  {
    icon: Wrench,
    title: "Breadboarding & soldering",
    blurb:
      "Pupils prototype on a breadboard, then learn to solder a clean, lasting joint — practising patience, care and steady attention to detail.",
  },
  {
    icon: Cpu,
    title: "Microcontrollers",
    blurb:
      "Working with Arduino-style boards, students give their circuits a brain — reading inputs, driving outputs and bringing simple ideas to life.",
  },
  {
    icon: Radio,
    title: "Sensors & actuators",
    blurb:
      "Light, distance, temperature and motion become signals a circuit can read, while motors and servos turn those signals into movement.",
  },
  {
    icon: Layers,
    title: "Embedded firmware",
    blurb:
      "Pupils write the small, careful programs that live on a chip — learning how software and hardware meet at the heart of every device.",
  },
  {
    icon: Battery,
    title: "Power & safety",
    blurb:
      "From choosing a power source to working safely with tools and components, students learn the disciplined habits good engineers never skip.",
  },
];

export default function ElectronicsPage() {
  return (
    <>
      <PageHero
        overline="Innovation · Electronics"
        title="From circuits to embedded systems"
        description="Behind every robot is a quiet world of electronics. At NGA, students learn to build and understand it — wiring circuits, programming microcontrollers and giving their ideas a steady electrical heartbeat."
        image="/images/lab-small.jpg"
        imageAlt="Inside the NGA robotic maker laboratory"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />

      {/* 2 — Lead intro */}
      <Section tone="default" space="lg">
        <Container width="narrow">
          <Reveal>
            <Overline className="mb-5">The layer beneath the build</Overline>
            <h2 className="text-display-sm text-balance font-display text-foreground md:text-display-md">
              Electronics is where a good idea learns to behave
            </h2>
            <div className="mt-6 space-y-5 text-lead text-pretty text-muted-foreground">
              <p>
                A robot is only as capable as the electronics inside it. Before a
                machine can sense, move or decide, someone has to wire the
                circuit, choose the components and write the small program that
                makes it all hold together. At New Generation Academy, that
                quieter craft is treated as a discipline in its own right.
              </p>
              <p>
                Electronics underpins both the robotics our students love and the
                embedded systems they can go on to study as a trade. We teach it
                slowly and honestly — beginning with a single circuit and a single
                idea — so that pupils build genuine understanding rather than copy
                a finished result. It is patient, careful work, and we believe
                that kind of stewardship of one&apos;s gifts is worth learning
                well.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3 — What students learn */}
      <Section tone="muted" space="lg">
        <Container>
          <SectionHeader
            overline="In the lab"
            title="What students learn"
            description="Each project draws these threads together at once — the same blend of theory, dexterity and judgement that real electronics engineers rely on every day."
          />
          <Reveal
            stagger
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {topics.map((t) => {
              const Icon = t.icon;
              return (
                <RevealChild
                  key={t.title}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-colors hover:border-border-strong"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-pretty text-muted-foreground">
                    {t.blurb}
                  </p>
                </RevealChild>
              );
            })}
          </Reveal>
        </Container>
      </Section>

      {/* 4a — At the bench */}
      <Section tone="default" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ImagePlate
                ratio="landscape"
                label="At the bench"
                className="shadow-xl"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline className="mb-5 text-accent-strong">
                Hands on the work
              </Overline>
              <h2 className="text-display-sm text-balance font-display text-foreground">
                Learning at the workbench, one connection at a time
              </h2>
              <div className="mt-6 space-y-5 text-pretty text-muted-foreground">
                <p>
                  Real understanding lives in the fingertips. Our students gather
                  around the bench with breadboards, jumper wires and a handful of
                  components, building a circuit piece by piece and testing it as
                  they go. When something does not light up, that is the lesson —
                  a chance to look closely, trace the fault and try again.
                </p>
                <p>
                  Working side by side, pupils learn to share tools, explain their
                  reasoning and help one another finish well. The bench becomes a
                  place to practise diligence, humility and care — for the work and
                  for the people doing it alongside them.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-100 px-4 py-1.5 text-sm font-medium text-navy-800">
                  <Plug className="size-4" aria-hidden /> Prototype &amp; test
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-100 px-4 py-1.5 text-sm font-medium text-navy-800">
                  <Lightbulb className="size-4" aria-hidden /> Learn by making
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 4b — The maker laboratory */}
      <Section tone="muted" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal delay={0.08} className="lg:order-2">
              <ImagePlate
                src="/images/lab-main.jpg"
                alt="Inside the NGA robotic maker laboratory"
                ratio="landscape"
                label="The maker laboratory"
                className="shadow-xl"
              />
            </Reveal>
            <Reveal className="lg:order-1">
              <Overline className="mb-5">A place to make</Overline>
              <h2 className="text-display-sm text-balance font-display text-foreground">
                A maker laboratory built for hands-on electronics
              </h2>
              <div className="mt-6 space-y-5 text-pretty text-muted-foreground">
                <p>
                  Our robotic maker laboratory is more than a robotics room — it is
                  a working electronics space. Here pupils find the tools,
                  components and room they need to move from a sketch on paper to a
                  circuit that actually runs, with somewhere safe to keep going
                  when a first attempt does not.
                </p>
                <p>
                  Having a dedicated space matters. It tells our students that this
                  work is taken seriously, and it gives them the freedom to tinker,
                  measure and refine — the slow, repeated practice out of which real
                  skill is grown.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-4 py-1.5 text-sm font-medium text-gold-700">
                  <Cog className="size-4" aria-hidden /> Tools &amp; components
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-4 py-1.5 text-sm font-medium text-gold-700">
                  <Zap className="size-4" aria-hidden /> Room to make
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 5 — Deep band: electronics → robotics & embedded trade */}
      <Section tone="deep" space="lg" className="overflow-hidden">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Overline className="mb-5 text-gold-400">
                Where it leads
              </Overline>
              <h2 className="text-display-sm text-balance font-display font-bold leading-[1.05] text-white md:text-display-md">
                The same skills that power robots and embedded systems
              </h2>
              <p className="mt-6 max-w-xl text-lead text-pretty text-white/70">
                Electronics is the bridge between an idea and a working machine.
                The circuits, microcontrollers and firmware our students learn
                here are exactly what bring a robot to life — and they are the
                foundation of embedded systems, which NGA is accredited to teach as
                a trade alongside software programming.
              </p>
              <p className="mt-4 max-w-xl text-pretty text-white/60">
                For some pupils this becomes a hobby; for others, the first step
                toward a calling. Either way, we want them to use what they build
                to serve others well.
              </p>
              <div className="mt-8">
                <Button asChild variant="accent" size="lg" withArrow>
                  <Link href="/innovation/robotics">
                    See it come together in robotics
                  </Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <ImagePlate
                src="/images/nga/event-robotics.png"
                alt="NGA students working on a robotics build"
                ratio="portrait"
                label="Electronics in action"
                className="shadow-2xl"
              >
                <div className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-navy-950/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  <Bot className="size-4 text-gold-400" aria-hidden />
                  Circuits at work
                  <ArrowRight className="size-3.5" aria-hidden />
                </div>
              </ImagePlate>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 6 — Closing CTA */}
      <CTASection
        title="Raise a maker who understands what makes it work"
        description="Come and see the maker laboratory for yourself, and discover how electronics gives NGA students the confidence to build, test and understand the technology around them."
      />
    </>
  );
}
