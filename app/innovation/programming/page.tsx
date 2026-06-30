import type { Metadata } from "next";
import Link from "next/link";
import {
  Code2,
  Lightbulb,
  Braces,
  Globe,
  Cpu,
  GitBranch,
  Layers,
  Sparkles,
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
  title: "Programming & Coding | Innovation | New Generation Academy",
  description:
    "At New Generation Academy, children write code from their earliest years through Secondary. As Rwanda's first accredited private coding academy, we teach software programming and embedded systems as a recognised trade.",
};

const strands = [
  {
    icon: Lightbulb,
    title: "Block-based & early coding",
    blurb:
      "The youngest learners meet logic, sequence and cause-and-effect through colourful block-based coding — building confidence and curiosity long before they touch a single line of syntax.",
  },
  {
    icon: Braces,
    title: "Python & general programming",
    blurb:
      "As reading and reasoning mature, pupils move into Python and the fundamentals of general-purpose programming: variables, loops, functions and the quiet discipline of solving a problem one step at a time.",
  },
  {
    icon: Globe,
    title: "Web development",
    blurb:
      "Learners build for the open web — structuring pages, styling interfaces and wiring up interactivity — so an idea in their imagination becomes something a classmate, a parent or a stranger can actually use.",
  },
  {
    icon: Cpu,
    title: "Embedded systems & firmware",
    blurb:
      "Code leaves the screen and meets the physical world. Pupils program microcontrollers and small devices, learning how software brings hardware to life — a recognised trade skill, taught from the ground up.",
  },
  {
    icon: Layers,
    title: "Software engineering practices",
    blurb:
      "Beyond making things work, we teach making things well: reading code, testing assumptions, breaking large problems into small ones and writing work that a teammate can understand tomorrow.",
  },
  {
    icon: GitBranch,
    title: "Version control & collaboration",
    blurb:
      "Real software is made together. Older pupils learn to track their work, branch and merge, review one another's contributions and build with the patience and honesty that good collaboration requires.",
  },
];

export default function ProgrammingPage() {
  return (
    <>
      <PageHero
        overline="Innovation · Programming"
        title="Code from day one"
        description="At New Generation Academy, programming is not an after-school club or a single optional subject. It is a language our children begin to speak from their earliest years — and one we are accredited to teach as a trade."
        image="/images/assets/asset19.jpeg"
        imageAlt="NGA pupils working together in a coding class"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />

      {/* 2 — Lead intro */}
      <Section tone="default" space="lg">
        <Container width="narrow">
          <Reveal>
            <Overline>A thread through every year</Overline>
            <p className="mt-6 text-balance font-display text-display-sm text-foreground">
              We believe a child who can shape a computer can help shape their
              world — and do it for the good of their neighbour.
            </p>
            <div className="mt-8 flex flex-col gap-5 text-lg text-pretty text-muted-foreground">
              <p>
                Coding runs the full length of an NGA education. It begins in the
                early years with play and pattern, grows through the primary
                phase into genuine programming, and matures in Secondary into the
                kind of work that opens real doors. At each stage the craft is
                taught with the same care we give to reading, mathematics and
                character.
              </p>
              <p>
                New Generation Academy is Rwanda&rsquo;s first accredited private
                coding academy — officially accredited to teach software
                programming and embedded systems as a recognised trade. That
                accreditation means our pupils are not simply playing with
                technology; they are building skills the nation has formally
                recognised, anchored throughout in a Christ-centred conviction
                that gifts are given to be used in service of others.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3 — Strands grid */}
      <Section tone="muted" space="lg">
        <Container>
          <SectionHeader
            overline="What pupils learn"
            title="Six strands, woven from the early years to Secondary"
            description="Each strand builds on the last, so confidence and capability grow together — from a first block of code to software that runs on a real device."
          />
          <Reveal
            stagger
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {strands.map((s) => {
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

      {/* 4 — Accredited coding academy: alternating image + text */}
      <Section tone="default" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <ImagePlate
                src="/images/lab-main.jpg"
                alt="The NGA coding lab"
                ratio="landscape"
                label="The coding lab"
                parallax
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>An accredited trade</Overline>
              <h2 className="mt-5 text-display-sm text-balance text-foreground md:text-display-md">
                Recognised skills, taught with conviction
              </h2>
              <div className="mt-6 flex flex-col gap-5 text-lg text-pretty text-muted-foreground">
                <p>
                  Because our programme is formally accredited, the work pupils do
                  here carries weight beyond the classroom. Software programming
                  and embedded systems are taught as a trade — a path to real
                  qualification, real craftsmanship and real contribution.
                </p>
                <p>
                  Our teachers pair technical depth with patience, meeting each
                  learner where they are. The aim is never code for its own sake,
                  but capable young people who can think clearly, work
                  honestly and build things that serve their families,
                  their communities and their country.
                </p>
              </div>
              <div className="mt-8">
                <Button asChild variant="outline" size="lg" withArrow>
                  <Link href="/innovation">Explore innovation at NGA</Link>
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20 lg:mt-24">
            <Reveal delay={0.08} className="lg:order-2">
              <ImagePlate
                src="/images/lab-small.jpg"
                alt="A pupil at work in the lab"
                ratio="portrait"
                label="Hands on the work"
                parallax
              />
            </Reveal>
            <Reveal className="lg:order-1">
              <Overline>From play to practice</Overline>
              <h2 className="mt-5 text-display-sm text-balance text-foreground md:text-display-md">
                A long runway, not a crash course
              </h2>
              <div className="mt-6 flex flex-col gap-5 text-lg text-pretty text-muted-foreground">
                <p>
                  Starting young changes everything. By the time our pupils reach
                  the accredited trade work in Secondary, programming already
                  feels familiar — a tool they have used to make games, websites
                  and small inventions for years.
                </p>
                <p>
                  That long runway lets us teach the harder, more rewarding parts
                  of the craft without rushing: how to debug with calm, how to
                  read someone else&rsquo;s code with grace, and how to keep
                  going when a problem refuses to budge.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 5 — Deep band: external Coding Academy */}
      <Section tone="deep" space="lg" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-1/2 size-[30rem] -translate-y-1/2 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.5), rgba(212,175,55,0.18) 45%, transparent 70%)",
          }}
        />
        <Container width="narrow" className="relative text-center">
          <Reveal>
            <span className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
              <Code2 className="size-7" aria-hidden />
            </span>
            <Overline className="mt-7 justify-center text-gold-400">
              The NGA Coding Academy
            </Overline>
            <h2 className="mt-6 text-balance font-display text-display-md font-bold leading-[1.05] tracking-tight text-white">
              A dedicated home for serious young coders
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lead text-pretty text-white/70">
              Alongside coding across the school, NGA runs a separate, accredited
              Coding Academy — a focused programme for learners ready to go
              deeper into software programming and embedded systems as a trade.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button asChild variant="accent" size="lg">
                <a
                  href="https://coding.nga.ac.rw"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit the Coding Academy
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </Button>
              <Button asChild variant="onDark" size="lg">
                <Link href="/innovation">More on innovation</Link>
              </Button>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-white/50">
              <Sparkles className="size-4 text-gold-400" aria-hidden />
              coding.nga.ac.rw — opens in a new tab
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* 6 — Closing CTA */}
      <CTASection
        title="Raise a child who can build"
        description="From a first block of code to an accredited trade, NGA gives young people the skills — and the character — to shape what comes next. We would love to show you how."
      />
    </>
  );
}
