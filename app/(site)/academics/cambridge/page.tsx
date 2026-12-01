import type { Metadata } from "next";
import Link from "next/link";
import {
  Globe,
  ListChecks,
  Scale,
  MapPin,
  ShieldCheck,
  HeartHandshake,
  RefreshCw,
  Lightbulb,
  Sparkles,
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
  title: "The Cambridge Curriculum",
  description:
    "Why New Generation Academy follows the Cambridge curriculum: an internationally recognised pathway from Primary to IGCSE, built around confident, responsible, reflective, innovative and engaged learners.",
};

const pathway = [
  {
    stage: "Nursery",
    ages: "Early years",
    body: "Play-based learning that builds confidence, language and a love of discovery.",
    href: undefined,
  },
  {
    stage: "Cambridge Primary",
    ages: "Ages 6–11",
    body: "Clear learning objectives in English, Mathematics and Science, within a broad curriculum.",
    href: "/academics/primary",
  },
  {
    stage: "Cambridge Lower Secondary",
    ages: "Ages 11–14",
    body: "Greater depth and independence, with the Checkpoint benchmark at the end of the stage.",
    href: "/academics/lower-secondary",
  },
  {
    stage: "Cambridge Upper Secondary",
    ages: "Ages 14–16",
    body: "Cambridge IGCSE — internationally recognised qualifications across a wide range of subjects.",
    href: "/academics/upper-secondary",
  },
];

const attributes = [
  {
    icon: ShieldCheck,
    title: "Confident",
    body: "in working with information and ideas — their own and those of others.",
  },
  {
    icon: HeartHandshake,
    title: "Responsible",
    body: "for themselves, responsive to and respectful of others.",
  },
  {
    icon: RefreshCw,
    title: "Reflective",
    body: "as learners, developing their ability to learn.",
  },
  {
    icon: Lightbulb,
    title: "Innovative",
    body: "and equipped for new and future challenges.",
  },
  {
    icon: Sparkles,
    title: "Engaged",
    body: "intellectually and socially, ready to make a difference.",
  },
];

const reasons = [
  {
    icon: Globe,
    title: "Recognised worldwide",
    body: "Cambridge qualifications are understood and respected by universities and employers around the world.",
  },
  {
    icon: ListChecks,
    title: "Clear progression",
    body: "Each stage has defined learning objectives, so progress from one year to the next is deliberate and visible.",
  },
  {
    icon: Scale,
    title: "Knowledge and skills",
    body: "A balance of subject knowledge with the skills to apply it — reasoning, communicating and solving problems.",
  },
  {
    icon: MapPin,
    title: "Rooted in Rwanda",
    body: "We align our work with national education priorities through the Rwanda Education Board, so global and local belong together.",
  },
];

export default function CambridgePage() {
  return (
    <>
      <PageHero
        overline="Academics · Cambridge International"
        title="The Cambridge curriculum"
        description="An internationally recognised curriculum that NGA follows from Primary through IGCSE — trusted by schools and universities around the world."
        image="/images/lab-small.jpg"
        imageAlt="NGA students working at an electronics machine in the lab"
        crumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Cambridge", href: "/academics/cambridge" },
        ]}
      />

      {/* What it is */}
      <Section tone="default" space="md">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>What is Cambridge?</Overline>
              <h2 className="mt-6 text-balance text-display-sm text-foreground md:text-display-md">
                A global curriculum from the University of Cambridge
              </h2>
              <div className="mt-6 flex flex-col gap-4 text-pretty text-lg text-muted-foreground">
                <p>
                  Cambridge International Education is part of the University of
                  Cambridge. Its programmes and qualifications are taught in
                  schools around the world, giving students a shared, rigorous
                  standard wherever they learn.
                </p>
                <p>
                  The Cambridge Pathway takes learners step by step through
                  Primary, Lower Secondary and Upper Secondary, with each stage
                  designed to prepare them for the next.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <ImagePlate
                src="/images/assets/asset10.jpeg"
                alt="An NGA student presenting work in class"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="In the classroom"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Pathway */}
      <Section tone="muted" space="md">
        <Container>
          <SectionHeader
            overline="The pathway at NGA"
            title="Nursery through Secondary"
            description="One continuous journey, so children grow with us at every stage."
          />
          <Reveal stagger as="ol" className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {pathway.map((p, i) => (
              <RevealChild
                as="li"
                key={p.stage}
                className="relative flex flex-col rounded-2xl border border-border bg-card p-7"
              >
                <span className="font-mono text-xs text-accent-strong">
                  Stage {i + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
                  {p.stage}
                </h3>
                <p className="text-sm text-muted-foreground">{p.ages}</p>
                <p className="mt-4 flex-1 text-pretty text-sm text-muted-foreground">
                  {p.body}
                </p>
                {p.href && (
                  <Link
                    href={p.href}
                    className="mt-5 text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Learn more →
                  </Link>
                )}
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Learner attributes */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <Container className="relative">
          <Reveal className="max-w-2xl">
            <Overline className="text-gold-400">The Cambridge learner</Overline>
            <h2 className="mt-6 text-balance font-display text-display-md font-bold leading-[1.05] tracking-tight text-white">
              Five attributes we develop in every student
            </h2>
            <p className="mt-6 text-lead text-pretty text-white/70">
              Cambridge describes the learners it aims to develop through five
              attributes. They line up closely with what NGA already stands for.
            </p>
          </Reveal>
          <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {attributes.map((a) => (
              <RevealChild
                key={a.title}
                className="rounded-2xl border border-white/12 bg-white/[0.04] p-6"
              >
                <a.icon className="size-5 text-gold-400" aria-hidden />
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {a.title}
                </h3>
                <p className="mt-2 text-pretty text-sm text-white/65">{a.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Why */}
      <Section tone="default" space="md">
        <Container>
          <SectionHeader
            overline="Why we chose Cambridge"
            title="Global standards, local roots"
            aside={
              <Button asChild variant="outline" withArrow>
                <Link href="/academics/philosophy">Our learning philosophy</Link>
              </Button>
            }
          />
          <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2">
            {reasons.map((r) => (
              <RevealChild
                key={r.title}
                className="flex gap-5 rounded-2xl border border-border bg-card p-7"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-100 text-gold-700">
                  <r.icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-pretty text-sm text-muted-foreground">{r.body}</p>
                </div>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="See a Cambridge classroom at NGA"
        description="Visit our campus in Rugando to see how a Cambridge curriculum, Christ-centred values and real technology come together."
      />
    </>
  );
}
