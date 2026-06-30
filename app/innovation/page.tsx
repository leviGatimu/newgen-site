import type { Metadata } from "next";
import Link from "next/link";
import {
  Bot,
  Code2,
  BrainCircuit,
  Cog,
  CircuitBoard,
  Printer,
  Boxes,
  Trophy,
  Layers,
  GraduationCap,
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
  title: "Innovation",
  description:
    "Robotics, artificial intelligence and coding from day one — the Innovation Hub at New Generation Academy, where a Christ-centred education meets a maker's mind.",
};

const areas = [
  {
    icon: Bot,
    title: "Robotics",
    blurb: "Designing, building and programming machines in our maker laboratory.",
    href: "/innovation/robotics",
  },
  {
    icon: Code2,
    title: "Programming",
    blurb: "Software and embedded systems, taught as a real, accredited trade.",
    href: "/innovation/programming",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    blurb: "Africa's first IOAI hub — preparing learners for the AI age.",
    href: "/innovation/ai",
  },
  {
    icon: Cog,
    title: "Engineering",
    blurb: "Turning ideas into working prototypes through hands-on design.",
    href: "/innovation/engineering",
  },
  {
    icon: CircuitBoard,
    title: "Electronics",
    blurb: "Circuits, sensors and microcontrollers that bring projects to life.",
    href: "/innovation/electronics",
  },
  {
    icon: Printer,
    title: "3D Printing",
    blurb: "Rapid prototyping that lets students hold their ideas in their hands.",
    href: "/innovation/3d-printing",
  },
  {
    icon: Boxes,
    title: "Student Projects",
    blurb: "Real builds, solving real problems for our community and beyond.",
    href: "/innovation/projects",
  },
  {
    icon: Trophy,
    title: "Competitions",
    blurb: "Olympiads, robotics challenges and national stages, side by side.",
    href: "/innovation/competitions",
  },
  {
    icon: Layers,
    title: "Gallery",
    blurb: "A look inside the lab — the builds, the events, the breakthroughs.",
    href: "/innovation/gallery",
  },
];

const milestones = [
  {
    icon: BrainCircuit,
    title: "Africa's first IOAI hub",
    body: "NGA is the continent's first hub for the International Olympiad in Artificial Intelligence — putting Rwandan learners on the global AI stage.",
  },
  {
    icon: GraduationCap,
    title: "Accredited coding academy",
    body: "Home to Rwanda's first accredited private coding academy, where software programming and embedded systems are taught as a recognised trade.",
  },
  {
    icon: Bot,
    title: "Robotics 4 Youth ambassador",
    body: "An Ambassador for Robotics 4 Youth — partnered with Rwanda's Ministry of ICT & Innovation and GIZ to build a robotic maker laboratory.",
  },
];

export default function InnovationPage() {
  return (
    <>
      <PageHero
        overline="Innovation"
        title="The flame of NGA"
        description="Robotics, artificial intelligence and coding from day one — at New Generation Academy, a Christ-centred education is paired with the curiosity, courage and craft to build what the world needs next."
        image="/images/lab-main.jpg"
        imageAlt="Students at work in the NGA innovation laboratory"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />

      {/* Lead intro — image + vision */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/lab-small.jpg"
                alt="Young engineers building in the NGA maker laboratory"
                ratio="landscape"
                parallax
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="The Innovation Hub"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>The Innovation Hub</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                Where faith, curiosity and a maker&apos;s mind meet.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Innovation is the flame of NGA. From their first years, our
                learners do not just study technology — they build with it.
                Robotics, AI, coding and electronics are woven into everyday
                life, so that knowledge becomes craft and ideas become things
                that work.
              </p>
              <p className="mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
                We hold this together with character. Every project is an
                invitation to create with excellence and serve with purpose —
                forming young people ready to lead in the age ahead.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Featured grid — sub-areas */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Explore the hub"
            title="Nine ways our learners build the future"
            description="Step into any corner of the Innovation Hub — each one a place to make, test, break and rebuild."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {areas.map((a) => (
              <RevealChild key={a.href}>
                <Link
                  href={a.href}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent-strong/50 hover:shadow-md"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-gold-100 text-gold-700 transition-colors group-hover:bg-accent-strong group-hover:text-white">
                    <a.icon className="size-6" />
                  </span>
                  <h3 className="mt-6 flex items-center gap-2 font-display text-xl font-bold text-foreground">
                    {a.title}
                    <ArrowUpRight className="size-4 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-strong" />
                  </h3>
                  <p className="mt-3 text-pretty text-muted-foreground">
                    {a.blurb}
                  </p>
                </Link>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Recognition — deep band */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-1/2 size-[34rem] -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.5), rgba(212,175,55,0.18) 45%, transparent 70%)",
          }}
        />
        <Container className="relative">
          <Reveal className="max-w-2xl">
            <Overline className="text-gold-400">Recognition</Overline>
            <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.08] tracking-tight text-white md:text-display-md">
              A first for Rwanda — and for the continent.
            </h2>
            <p className="mt-6 text-pretty text-lg text-white/70">
              Our work in the Innovation Hub has earned partnerships and
              recognition that open real doors for our learners — including a
              hosted delegation from UNESCO, Bulgaria and the Ministry of ICT &amp;
              Innovation.
            </p>
          </Reveal>
          <Reveal
            stagger
            className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3"
          >
            {milestones.map((m) => (
              <RevealChild
                key={m.title}
                className="flex flex-col gap-4 bg-navy-950 p-8 lg:p-10"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-gold-500 text-navy-900">
                  <m.icon className="size-6" />
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {m.title}
                </h3>
                <p className="text-pretty text-white/60">{m.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* External coding academy */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <Reveal>
              <Overline>Coding Academy</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground md:text-display-md">
                A coding academy with a home of its own.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Rwanda&apos;s first accredited private coding academy runs its own
                programmes in software programming and embedded systems — a full
                trade pathway for serious young builders. Explore courses,
                projects and enrolment on the dedicated site.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild variant="accent" size="lg" withArrow>
                  <a
                    href="https://coding.nga.ac.rw"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit the Coding Academy
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/innovation/programming">See programming at NGA</Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <ImagePlate
                src="/images/assets/asset19.jpeg"
                alt="An NGA student writing code"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="coding.nga.ac.rw"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        overline="Build with us · 2026"
        title="Come and see the flame for yourself."
        description="Tour the Innovation Hub and the maker laboratory, and discover how robotics, AI and coding shape everyday learning at NGA."
      />
    </>
  );
}
