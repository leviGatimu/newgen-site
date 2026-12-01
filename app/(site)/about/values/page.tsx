import type { Metadata } from "next";
import {
  Brain,
  Dumbbell,
  Flame,
  HandHeart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sprout,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Our Values",
  description:
    "The values that shape New Generation Academy — a Christ-centred, holistic education that nurtures the body, soul and spirit of every child.",
};

const holistic = [
  {
    icon: Dumbbell,
    title: "Body",
    body: "Health, sport and hands-on, active learning that engages the whole child.",
  },
  {
    icon: Brain,
    title: "Soul",
    body: "Mind and character — knowledge, ethics and emotional growth held together.",
  },
  {
    icon: Flame,
    title: "Spirit",
    body: "Faith, purpose and a Christ-centred foundation beneath everything we do.",
  },
];

const values = [
  {
    icon: Flame,
    title: "Faith",
    body: "Christ-centred knowledge and a love of God at the heart of all we do.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    body: "Honesty, humility and doing what is right — even when no one is watching.",
  },
  {
    icon: Sparkles,
    title: "Excellence",
    body: "Bringing our very best to every lesson, project and competition.",
  },
  {
    icon: HandHeart,
    title: "Compassion",
    body: "Genuine care for one another and for the children entrusted to us.",
  },
  {
    icon: Leaf,
    title: "Stewardship",
    body: "An environmentally conscious mindset — caring for the world we share.",
  },
  {
    icon: Sprout,
    title: "Service",
    body: "Using our gifts to positively impact our community and the world stage.",
  },
];

export default function ValuesPage() {
  return (
    <>
      <PageHero
        overline="About New Generation Academy"
        title="Our values"
        description="At NGA, character is taught as carefully as any subject — a Christ-centred education for the whole child."
        image="/images/assets/asset21.jpg"
        imageAlt="New Generation Academy primary students in class"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Intro */}
      <Section tone="default">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>The whole child</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground md:text-display-md">
                We educate the{" "}
                <span className="text-primary">body, soul and spirit</span> —
                integrating Christ-centred values with a tech-driven mindset.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Holistic — Body / Soul / Spirit */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 size-[34rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.45), transparent 65%)",
          }}
        />
        <Container className="relative">
          <Reveal
            stagger
            className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3"
          >
            {holistic.map((h) => (
              <RevealChild
                key={h.title}
                className="flex flex-col gap-4 bg-navy-950 p-8 lg:p-10"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-gold-500 text-navy-900">
                  <h.icon className="size-6" />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  {h.title}
                </h3>
                <p className="text-pretty text-white/60">{h.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Core values — editorial numbered grid */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="What we live by"
            title="The values we nurture in every learner"
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {values.map((v, i) => (
              <RevealChild
                key={v.title}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                    <v.icon className="size-5" />
                  </span>
                  <span className="font-display text-2xl font-bold text-border-strong">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {v.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{v.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Closing image + verse-style line */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/assets/asset8.jpeg"
                alt="An NGA student presenting their project"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Character first"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>Why it matters</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Knowledge makes a student capable. Character makes a leader.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Our goal is not only to grow able minds, but to form outstanding
                leaders — young people of faith and integrity, ready for the
                changes the world needs.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        title="An education that shapes character"
        description="Visit our campus in Rugando and see how faith, excellence and care come together in everyday life at NGA."
      />
    </>
  );
}
