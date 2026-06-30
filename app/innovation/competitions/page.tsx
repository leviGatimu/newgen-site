import type { Metadata } from "next";
import Link from "next/link";
import {
  Trophy,
  Brain,
  Bot,
  Code,
  Sparkles,
  Target,
  Flag,
  Users,
  GraduationCap,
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
  title: "Competitions | Innovation | New Generation Academy",
  description:
    "Competing on the national and global stage. As Africa's first International Olympiad in AI hub and an Ambassador for Robotics 4 Youth, NGA prepares students to take part with skill, character and grace.",
};

const arenas = [
  {
    icon: Brain,
    title: "International Olympiad in AI",
    blurb:
      "NGA is Africa's first hub for the International Olympiad in AI (IOAI) — a role we hold with humility. It opens a door for our students to engage with one of the world's most demanding youth contests in artificial intelligence.",
  },
  {
    icon: Bot,
    title: "Robotics challenges",
    blurb:
      "As an Ambassador for Robotics 4 Youth — held with the Ministry of ICT & Innovation and GIZ — we encourage students to build, program and test their robots, and to take part in robotics challenges with confidence.",
  },
  {
    icon: Code,
    title: "Coding & hackathons",
    blurb:
      "These are the kinds of competitions our students take part in — long days of problem-solving where pupils write, debug and ship working code against the clock, learning to think clearly under pressure.",
  },
  {
    icon: Sparkles,
    title: "STEM fairs & showcases",
    blurb:
      "Students present projects to curious judges and visitors — explaining their thinking, defending their choices and turning months of work into a story others can understand and enjoy.",
  },
  {
    icon: Target,
    title: "Maths & science olympiads",
    blurb:
      "The kinds of contests where a single elegant idea unlocks a hard problem. Pupils stretch their reasoning, sit with difficulty patiently, and discover the quiet joy of a proof that holds.",
  },
  {
    icon: Flag,
    title: "Debate & innovation pitches",
    blurb:
      "From structured debate to pitching a new idea, students learn to speak with clarity and conviction — to listen well, argue honestly, and carry themselves with grace whether they win the room or not.",
  },
];

export default function CompetitionsPage() {
  return (
    <>
      <PageHero
        overline="Innovation · Competitions"
        title="Competing on the national & global stage"
        description="At New Generation Academy, competition is never the point in itself — it is a place to test what we have learned, to grow in character, and to offer our best work as a gift."
        image="/images/assets/asset20.jpg"
        imageAlt="NGA students at a robotics competition"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />

      {/* 2 — Lead intro */}
      <Section tone="default" space="lg">
        <Container width="narrow">
          <Reveal>
            <Overline className="mb-5">Why we compete</Overline>
            <h2 className="text-display-sm text-balance font-display text-foreground md:text-display-md">
              A contest is a classroom with a heartbeat
            </h2>
            <div className="mt-6 space-y-5 text-lead text-pretty text-muted-foreground">
              <p>
                We hold competition as a goal — not for the trophy on a shelf,
                but for what the preparation asks of a child. A deadline and an
                audience turn loose curiosity into disciplined craft: students
                learn to plan, to refine, to present their thinking and to keep
                going when a first attempt falls short.
              </p>
              <p>
                Just as importantly, competing forms character. Our pupils
                practise diligence, humility and grace under pressure — learning
                to celebrate one another, to handle both success and
                disappointment with an open hand, and to use their gifts to
                serve rather than to impress. That is the kind of excellence we
                are after at New Generation Academy.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3 — Competition areas grid */}
      <Section tone="muted" space="lg">
        <Container>
          <SectionHeader
            overline="Where we take part"
            title="The arenas our students step into"
            description="Some of these are roles we hold today; others are the kinds of competitions our students take part in. Each one stretches a different muscle — and all of them build the same patient, generous excellence."
          />
          <Reveal
            stagger
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {arenas.map((a) => {
              const Icon = a.icon;
              return (
                <RevealChild
                  key={a.title}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-colors hover:border-border-strong"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                    {a.title}
                  </h3>
                  <p className="mt-3 text-pretty text-muted-foreground">
                    {a.blurb}
                  </p>
                </RevealChild>
              );
            })}
          </Reveal>
        </Container>
      </Section>

      {/* 4a — How teams prepare */}
      <Section tone="default" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ImagePlate
                src="/images/nga/event-ai.png"
                alt="NGA students preparing for a competition together"
                ratio="landscape"
                label="In preparation"
                className="shadow-xl"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline className="mb-5 text-accent-strong">
                How teams prepare
              </Overline>
              <h2 className="text-display-sm text-balance font-display text-foreground">
                The work happens long before the day
              </h2>
              <div className="mt-6 space-y-5 text-pretty text-muted-foreground">
                <p>
                  Preparation at NGA is quiet, steady and shared. Teams meet to
                  break a problem into parts, to research, to prototype and to
                  rehearse — guided by teachers who coach as much as they
                  instruct. Pupils learn to document their thinking and to
                  explain it plainly to someone who has never seen it before.
                </p>
                <p>
                  We treat every rehearsal as practice for life: showing up
                  prepared, supporting a teammate who is struggling, and
                  offering work we can be proud of. The result on the day
                  matters less than the people our students are becoming while
                  they get ready for it.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-100 px-4 py-1.5 text-sm font-medium text-navy-800">
                  <Users className="size-4" aria-hidden /> Coached in teams
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-100 px-4 py-1.5 text-sm font-medium text-navy-800">
                  <GraduationCap className="size-4" aria-hidden /> Learning by doing
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 4b — IOAI hub & Robotics 4 Youth (truthful real facts) */}
      <Section tone="default" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal delay={0.08} className="lg:order-2">
              <ImagePlate
                src="/images/nga/event-robotics.png"
                alt="NGA robotics team at work ahead of a challenge"
                ratio="landscape"
                label="On the floor"
                className="shadow-xl"
              />
            </Reveal>
            <Reveal className="lg:order-1">
              <Overline className="mb-5">A platform to take part</Overline>
              <h2 className="text-display-sm text-balance font-display text-foreground">
                Roles that open real doors
              </h2>
              <div className="mt-6 space-y-5 text-pretty text-muted-foreground">
                <p>
                  Being Africa&apos;s first International Olympiad in AI hub
                  means our students can engage with a global community at the
                  frontier of their field — not as spectators, but as
                  participants who prepare seriously and contribute what they
                  can.
                </p>
                <p>
                  Our Ambassador role for Robotics 4 Youth, held with the
                  Ministry of ICT &amp; Innovation and GIZ, carries the same
                  spirit: it lets us champion robotics as a place where every
                  child can find a seat at the table, and to encourage more
                  young people to step forward and take part.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-4 py-1.5 text-sm font-medium text-gold-700">
                  <Brain className="size-4" aria-hidden /> IOAI hub
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-4 py-1.5 text-sm font-medium text-gold-700">
                  <Bot className="size-4" aria-hidden /> Robotics 4 Youth
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 5 — Deep band: the value of competing */}
      <Section tone="deep" space="lg" className="overflow-hidden">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Overline className="mb-5 text-gold-400">
                Why it matters
              </Overline>
              <h2 className="text-display-sm text-balance font-display font-bold leading-[1.05] text-white md:text-display-md">
                Win or lose, the child is being formed
              </h2>
              <p className="mt-6 max-w-xl text-lead text-pretty text-white/70">
                We measure competition not by medals but by the people our
                students become through it — courageous, humble, diligent, and
                quick to honour the work of others. That formation outlasts any
                single result.
              </p>
              <p className="mt-4 max-w-xl text-pretty text-white/60">
                Behind every contest lies months of patient making. See the
                projects our students build — the real work that prepares them
                to step onto the stage.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="accent" size="lg" withArrow>
                  <Link href="/innovation/projects">Explore student projects</Link>
                </Button>
                <Button asChild variant="onDark" size="lg">
                  <Link href="/innovation">Back to Innovation</Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <ImagePlate
                src="/images/auditorium.jpg"
                alt="NGA students gathered for a showcase"
                ratio="portrait"
                label="The bigger picture"
                className="shadow-2xl"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 6 — Closing CTA */}
      <CTASection
        title="Raise a competitor with character"
        description="Come and see how New Generation Academy prepares confident, generous students to take part on the national and global stage — and to do it with grace."
      />
    </>
  );
}
