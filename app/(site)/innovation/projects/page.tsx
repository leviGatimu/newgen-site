import type { Metadata } from "next";
import Link from "next/link";
import {
  Bot,
  Sprout,
  HeartPulse,
  Cpu,
  Code,
  CircuitBoard,
  Lightbulb,
  Layers,
  Trophy,
  ArrowUpRight,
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
  title: "Student Projects",
  description:
    "From autonomous robots to smart-farming sensors and AI experiments — explore the kinds of projects New Generation Academy learners build in the maker laboratory, where faith meets hands-on craft.",
};

const categories = [
  {
    icon: Bot,
    title: "Autonomous robots",
    blurb:
      "Wheeled and arm-based machines that sense, decide and move on their own — the kind of build students take from sketch to working prototype in the maker lab.",
  },
  {
    icon: Sprout,
    title: "Smart-farming sensors",
    blurb:
      "Soil, moisture and climate sensing that speaks to Rwanda's land — an area where learners explore how technology can serve the families who grow our food.",
  },
  {
    icon: HeartPulse,
    title: "Assistive technology",
    blurb:
      "Gadgets designed with care for people who need them — projects that begin with a neighbour's real need and ask how engineering can answer it.",
  },
  {
    icon: Cpu,
    title: "AI experiments",
    blurb:
      "Models that recognise images, language or patterns — hands-on explorations that demystify how modern AI learns and where it can be trusted.",
  },
  {
    icon: Code,
    title: "Web & mobile apps",
    blurb:
      "Software built to solve a problem someone actually has — students plan, code and ship small apps from idea through to a usable interface.",
  },
  {
    icon: CircuitBoard,
    title: "Embedded gadgets",
    blurb:
      "Microcontrollers, circuits and sensors wired into purpose-built devices — where electronics and code meet in something you can hold.",
  },
];

const lifecycle = [
  {
    step: "01",
    icon: Lightbulb,
    title: "Idea",
    body: "Every project starts with a question worth asking — a problem in the community, a curiosity from class, or a challenge a student simply cannot put down. Mentors help shape it into something buildable.",
    image: "/images/showcase/student-demo.jpg",
    alt: "An NGA student demonstrating her project to a visitor",
    label: "Where it begins",
  },
  {
    step: "02",
    icon: Layers,
    title: "Build",
    body: "In the maker laboratory, ideas meet tools. Learners prototype, write code, wire electronics and test — failing, fixing and iterating until the thing works. They build with excellence, because the craft matters.",
    image: "/images/lab-main.jpg",
    alt: "Students building in the NGA maker laboratory",
    label: "In the lab",
  },
  {
    step: "03",
    icon: Trophy,
    title: "Showcase",
    body: "Finished work is meant to be shared. Students present their builds to peers, families and visitors — and the strongest go on to competitions, where their craft is tested on a wider stage.",
    image: "/images/nga/event-robotics.png",
    alt: "An NGA robotics showcase event",
    label: "Out in the open",
  },
];

export default function StudentProjectsPage() {
  return (
    <>
      <PageHero
        overline="Innovation · Student Projects"
        title="What our students build"
        description="Robots that move on their own, sensors for the farm, apps that solve real problems — at New Generation Academy, learning becomes something you can hold. Here is the kind of work our learners make."
        image="/images/assets/asset4.jpg"
        imageAlt="An NGA student presenting a project"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />

      {/* Lead intro — project-based learning */}
      <Section tone="default">
        <Container width="narrow">
          <Reveal>
            <Overline>Project-based learning</Overline>
            <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
              We learn by building things that matter.
            </h2>
            <p className="mt-6 text-pretty text-lg text-muted-foreground">
              At NGA, technology is not something our learners only read about —
              it is something they make. Across robotics, coding, AI, electronics
              and engineering, students work hands-on, taking an idea all the way
              to a build they can test, hold and improve.
            </p>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              The maker laboratory gives them the tools; mentors give them the
              guidance; and a Christ-centred ethos gives them the why. Every
              project is a chance to create with excellence and serve with
              purpose — so that knowledge becomes craft, and craft becomes a
              gift to the people around them.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Showcase grid — illustrative project categories */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Areas our learners explore"
            title="Six kinds of projects, one maker's mind"
            description="These are areas students work in, not a list of past awards — illustrations of the range of builds the Innovation Hub makes possible."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {categories.map((c) => (
              <RevealChild key={c.title}>
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent-strong/50 hover:shadow-md">
                  <span className="grid size-12 place-items-center rounded-xl bg-gold-100 text-gold-700 transition-colors group-hover:bg-accent-strong group-hover:text-white">
                    <c.icon className="size-6" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-pretty text-muted-foreground">
                    {c.blurb}
                  </p>
                </div>
              </RevealChild>
            ))}
          </Reveal>

          {/* A pair of plates to ground the categories in the lab */}
          <Reveal stagger className="mt-6 grid gap-6 sm:grid-cols-2">
            <RevealChild>
              <ImagePlate
                src="/images/assets/asset20.jpg"
                alt="An NGA student at work on a build"
                ratio="landscape"
                className="rounded-2xl ring-1 ring-border"
                label="From the workbench"
              />
            </RevealChild>
            <RevealChild>
              <ImagePlate
                src="/images/nga/event-ai.png"
                alt="An NGA AI learning session"
                ratio="landscape"
                className="rounded-2xl ring-1 ring-border"
                label="Exploring AI"
              />
            </RevealChild>
          </Reveal>
        </Container>
      </Section>

      {/* Project lifecycle — alternating image + text */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="How a project comes to life"
            title="Idea, build, showcase"
            description="Every project travels the same path — from a question worth asking to a build worth sharing."
          />
          <div className="mt-16 flex flex-col gap-16 lg:gap-24">
            {lifecycle.map((phase, i) => (
              <div
                key={phase.step}
                className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
              >
                <Reveal
                  className={i % 2 === 1 ? "lg:order-2" : undefined}
                >
                  <ImagePlate
                    src={phase.image}
                    alt={phase.alt}
                    ratio="landscape"
                    parallax
                    className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                    label={phase.label}
                  />
                </Reveal>
                <Reveal
                  delay={0.08}
                  className={i % 2 === 1 ? "lg:order-1" : undefined}
                >
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-xl bg-navy-100 text-navy-800">
                      <phase.icon className="size-6" />
                    </span>
                    <span className="font-display text-4xl font-bold text-accent-strong">
                      {phase.step}
                    </span>
                  </div>
                  <h3 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                    {phase.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
                    {phase.body}
                  </p>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Deep band — onward links */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-1/2 size-[34rem] -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.5), rgba(212,175,55,0.18) 45%, transparent 70%)",
          }}
        />
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline className="text-gold-400">See more of the work</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.08] tracking-tight text-white md:text-display-md">
                The best builds don&apos;t stop at the lab door.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-white/70">
                Some projects go on to compete on national and international
                stages; all of them leave a mark on the people who made them.
                Follow the work from the competition floor to the gallery wall.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row">
                <Link
                  href="/innovation/competitions"
                  className="group flex flex-1 flex-col rounded-2xl border border-white/12 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors hover:bg-white/[0.08]"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-gold-500 text-navy-900">
                    <Trophy className="size-5" />
                  </span>
                  <h3 className="mt-5 flex items-center gap-2 font-display text-lg font-bold text-white">
                    Competitions
                    <ArrowUpRight className="size-4 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </h3>
                  <p className="mt-2 text-pretty text-sm text-white/60">
                    Where our builders test their craft on a wider stage.
                  </p>
                </Link>
                <Link
                  href="/innovation/gallery"
                  className="group flex flex-1 flex-col rounded-2xl border border-white/12 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors hover:bg-white/[0.08]"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-gold-500 text-navy-900">
                    <Layers className="size-5" />
                  </span>
                  <h3 className="mt-5 flex items-center gap-2 font-display text-lg font-bold text-white">
                    Gallery
                    <ArrowUpRight className="size-4 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </h3>
                  <p className="mt-2 text-pretty text-sm text-white/60">
                    A look inside the lab — the builds, the events, the breakthroughs.
                  </p>
                </Link>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="accent" size="lg" withArrow>
                  <Link href="/innovation/competitions">See competitions</Link>
                </Button>
                <Button asChild variant="onDark" size="lg">
                  <Link href="/innovation/gallery">Visit the gallery</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        overline="Build with us · 2026"
        title="Bring us your idea — we'll help you build it."
        description="Tour the Innovation Hub and the maker laboratory, and see how robotics, AI and coding turn curiosity into things that work."
      />
    </>
  );
}
