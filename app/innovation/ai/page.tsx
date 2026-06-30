import type { Metadata } from "next";
import Link from "next/link";
import {
  Brain,
  Layers,
  Eye,
  MessageSquare,
  Sparkles,
  Trophy,
  Globe,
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
  title: "Artificial Intelligence · Africa's First IOAI Hub",
  description:
    "New Generation Academy is Africa's first International Olympiad in Artificial Intelligence (IOAI) hub — teaching machine learning, computer vision and language with an unwavering commitment to ethical, Christ-centred innovation.",
};

const explorations = [
  {
    icon: Brain,
    title: "Foundations of machine learning",
    blurb:
      "Students meet the ideas behind modern AI — how models learn patterns from examples — building intuition before code, and clarity before complexity.",
  },
  {
    icon: Layers,
    title: "Data & datasets",
    blurb:
      "Good models begin with good data. Learners gather, clean and question their datasets, asking where information comes from and whom it represents.",
  },
  {
    icon: Eye,
    title: "Computer vision",
    blurb:
      "From recognising handwriting to reading the world through a camera, students explore how machines are taught to see — and where that sight falls short.",
  },
  {
    icon: MessageSquare,
    title: "Natural language",
    blurb:
      "Language models open a window onto how computers process meaning. Students experiment with text, translation and conversation across English and Kinyarwanda.",
  },
  {
    icon: Sparkles,
    title: "Ethics & responsible AI",
    blurb:
      "Every project returns to a question of character: is this true, is this fair, does this serve people well? Responsibility is taught as a first principle, not an afterthought.",
  },
  {
    icon: Trophy,
    title: "Olympiad preparation",
    blurb:
      "As an IOAI hub, NGA mentors its most curious students through the problem-solving, rigour and teamwork that the International Olympiad in Artificial Intelligence demands.",
  },
];

export default function ArtificialIntelligencePage() {
  return (
    <>
      <PageHero
        overline="Innovation · Artificial Intelligence"
        title="Africa's first IOAI hub, rooted in Christ-centred values"
        description="New Generation Academy is the continent's first International Olympiad in Artificial Intelligence hub — a place where young people learn to build intelligent systems thoughtfully, honestly and for the good of others."
        image="/images/nga/event-ai.png"
        imageAlt="Students at New Generation Academy exploring artificial intelligence"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />

      {/* 2 — Lead intro */}
      <Section tone="default" space="lg">
        <Container width="narrow">
          <Reveal>
            <Overline className="mb-5">A new generation of makers</Overline>
            <h2 className="text-balance font-display text-display-sm text-foreground md:text-display-md">
              We teach artificial intelligence the way we teach everything else —
              with rigour, wonder and conscience.
            </h2>
            <div className="mt-7 space-y-5 text-lead text-pretty text-muted-foreground">
              <p>
                At NGA, artificial intelligence is not a distant subject reserved
                for specialists. It is part of how our students learn to think:
                framing problems carefully, testing ideas against evidence, and
                weighing the human consequences of what they create. Following the
                Cambridge pathway, learners move from first principles to genuine
                fluency.
              </p>
              <p>
                That commitment carries national weight. NGA is Africa&apos;s first
                hub for the International Olympiad in Artificial Intelligence
                (IOAI) — a distinction that places our students alongside the
                world&apos;s most promising young AI talent. We hold that calling
                with humility, convinced that real intelligence, artificial or
                otherwise, is at its best when it is guided by wisdom and used to
                serve others.
              </p>
            </div>
            <div className="mt-9">
              <Button asChild variant="primary" size="lg" withArrow>
                <Link href="/admissions/visit">Visit the AI lab</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3 — What students explore */}
      <Section tone="muted" space="lg">
        <Container>
          <SectionHeader
            overline="Inside the curriculum"
            title="What our students explore"
            description="A coherent journey from the building blocks of machine learning to the responsibilities of building it well."
          />
          <Reveal
            stagger
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {explorations.map(({ icon: Icon, title, blurb }) => (
              <RevealChild
                key={title}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-8 transition-colors hover:border-accent-strong/40"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-3 text-pretty text-muted-foreground">{blurb}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* 4 — IOAI hub & delegation, alternating image + text */}
      <Section tone="default" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ImagePlate
                src="/images/lab-main.jpg"
                alt="The artificial intelligence and innovation lab at New Generation Academy"
                ratio="landscape"
                label="The AI & innovation lab"
                parallax
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline className="mb-5">A hub for the continent</Overline>
              <h2 className="text-balance font-display text-display-sm text-foreground md:text-display-md">
                Hosting the world at our gates
              </h2>
              <div className="mt-6 space-y-5 text-pretty text-muted-foreground">
                <p>
                  Being named Africa&apos;s first IOAI hub has drawn remarkable
                  visitors to Kigali. NGA welcomed a delegation that brought
                  together UNESCO, representatives from Bulgaria, and Rwanda&apos;s
                  Ministry of ICT &amp; Innovation — partners united by a shared
                  belief in the promise of young African minds.
                </p>
                <p>
                  Those conversations were not ceremonial. They were about
                  building lasting pathways: mentorship, access to tools, and a
                  vision in which Rwandan students help shape the future of
                  artificial intelligence rather than simply inherit it.
                </p>
              </div>
              <div className="mt-8">
                <Button asChild variant="outline" size="lg">
                  <Link href="/innovation">
                    Explore innovation at NGA
                    <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 5 — Deep band: ethical AI & global recognition */}
      <Section tone="deep" space="lg" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-1/3 size-[30rem] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(212,175,55,0.4), rgba(232,118,27,0.15) 45%, transparent 70%)",
          }}
        />
        <Container className="relative" width="narrow">
          <Reveal>
            <Overline className="text-gold-400" marker={false}>
              Ethical &amp; responsible AI
            </Overline>
            <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.05] tracking-tight text-white md:text-display-md">
              Intelligence in the service of people
            </h2>
            <div className="mt-7 space-y-5 text-pretty text-lg text-white/80">
              <p>
                Recognition on the world stage brings responsibility, not just
                pride. As a Christ-centred school, we teach that technology is a
                gift to be stewarded — powerful, but never neutral, and always
                accountable to the dignity of every person it touches.
              </p>
              <p>
                Our students learn to ask the harder questions: who benefits, who
                might be harmed, and what is true. We want the next generation of
                AI builders to leave Kigali not only skilled, but principled —
                ready to lead an industry that too often forgets to.
              </p>
            </div>
            <Reveal
              stagger
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-medium text-white/70"
            >
              <RevealChild className="inline-flex items-center gap-2.5">
                <Globe className="size-5 text-gold-400" aria-hidden />
                Africa&apos;s first IOAI hub
              </RevealChild>
              <RevealChild className="inline-flex items-center gap-2.5">
                <Sparkles className="size-5 text-gold-400" aria-hidden />
                Responsible by design
              </RevealChild>
              <RevealChild className="inline-flex items-center gap-2.5">
                <Trophy className="size-5 text-gold-400" aria-hidden />
                Olympiad-bound talent
              </RevealChild>
            </Reveal>
          </Reveal>
        </Container>
      </Section>

      {/* 6 — Closing CTA */}
      <CTASection
        overline="Innovation · Artificial Intelligence"
        title="Help shape the future of AI from Kigali"
        description="Join a Christ-centred Cambridge school where young people learn to build intelligent technology with skill, integrity and purpose."
      />
    </>
  );
}
