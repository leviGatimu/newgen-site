import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getSettings } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Scholarships & Bursaries",
  description:
    "Financial support at New Generation Academy — academic merit scholarships, innovation & STEM awards, need-based bursaries and family support, so a gifted student's opportunity is never limited by circumstance.",
};

const supportTypes = [
  {
    icon: Award,
    title: "Academic merit scholarships",
    body: "Recognising students who demonstrate exceptional academic ability, curiosity and a consistent commitment to excellence in their studies.",
  },
  {
    icon: Cpu,
    title: "Innovation & STEM scholarships",
    body: "For young innovators with standout talent in coding, robotics and the sciences — a natural fit for Rwanda's first private coding academy and Africa's first IOAI hub.",
  },
  {
    icon: HeartHandshake,
    title: "Need-based bursaries",
    body: "Assessed on family circumstances, these help capable students access an NGA education when financial need would otherwise stand in the way.",
  },
  {
    icon: Users,
    title: "Sibling & family support",
    body: "Consideration for families with more than one child at NGA, recognising the commitment of households who entrust us with several of their children.",
  },
];

const steps = [
  {
    title: "Start a conversation",
    body: "Email the admissions office with a short introduction to your child and the kind of support you are exploring. There is no separate scholarship portal — a simple message begins the process.",
  },
  {
    title: "Share your child's story",
    body: "We will guide you on what helps us understand your child — academic records, a portfolio of innovation or STEM work, or details of family circumstances for bursary requests.",
  },
  {
    title: "Case-by-case assessment",
    body: "Each request is reviewed individually by the admissions office. Awards are considered on merit, talent and need rather than a fixed formula, alongside the standard admissions process.",
  },
  {
    title: "Confirmation from the school",
    body: "The school confirms eligibility and the form any support takes in writing. Specific criteria and figures are always set and verified by NGA directly.",
  },
];

export default async function ScholarshipsPage() {
  const settings = await getSettings();
  const mailto = `mailto:${settings.email}?subject=${encodeURIComponent(
    "Scholarship enquiry",
  )}`;

  return (
    <>
      <PageHero
        overline="Admissions"
        title="Scholarships & bursaries"
        description="Opportunity at NGA should never be limited to a lucky few. Financial support helps gifted students access a Christ-centred, Cambridge education."
        image="/images/assets/asset18.jpg"
        imageAlt="A New Generation Academy student holding the Rwandan flag"
        crumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Scholarships", href: "/admissions/scholarships" },
        ]}
      />

      {/* Intro */}
      <Section tone="default">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>Opportunity for all</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground md:text-display-md">
                A great education shouldn&apos;t be reserved for the{" "}
                <span className="text-primary">lucky few</span>.
              </p>
              <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
                Our founder&apos;s vision was a school where talent — not
                circumstance — opens the door. Scholarships and bursaries are how
                we keep that promise: they help gifted and motivated students
                join NGA and flourish in a Christ-centred, tech-driven
                community, whatever their background.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Types of support */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Types of support"
            title="Ways we help families say yes"
            description="A few distinct routes, each assessed against its own criteria. The categories below describe who they are for — not amounts or places, which the school confirms directly."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {supportTypes.map((s) => (
              <RevealChild
                key={s.title}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                  <s.icon className="size-5" />
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{s.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* How to apply for support */}
      <Section tone="default">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="lg:sticky lg:top-28">
              <Overline>How to apply for support</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground md:text-display-md">
                Assessed case-by-case, with care
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                There is no rigid scoring sheet. Every request is read by our
                admissions office and weighed on its own merits — academic
                promise, innovation and STEM talent, and genuine family need.
              </p>
              <div className="mt-8">
                <Button asChild variant="accent" size="lg" withArrow>
                  <a href={mailto}>Email the admissions office</a>
                </Button>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="size-4 shrink-0 text-accent-strong" aria-hidden />
                <a href={mailto} className="link-underline">
                  {settings.email}
                </a>
                <span className="text-muted-foreground/70">
                  · subject &ldquo;Scholarship enquiry&rdquo;
                </span>
              </p>
            </Reveal>

            <Reveal stagger className="flex flex-col">
              {steps.map((step, i) => (
                <RevealChild
                  key={step.title}
                  className="flex gap-6 border-t border-border-strong py-7 first:border-t-0 first:pt-0"
                >
                  <span className="font-display text-2xl font-bold text-border-strong">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-pretty text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </RevealChild>
              ))}
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Reassurance image + note */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/assets/asset18.jpg"
                alt="A New Generation Academy student holding the Rwandan flag"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Talent, not circumstance"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>Good to know</Overline>
              <h2 className="mt-6 flex items-start gap-3 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                <Sparkles
                  className="mt-1 size-7 shrink-0 text-accent-strong"
                  aria-hidden
                />
                A door we want every able student to walk through.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                We&apos;d always rather start a conversation than have a family
                rule themselves out. If cost feels like a barrier, reach out —
                you may be surprised by what is possible.
              </p>
              <p className="mt-6 max-w-xl rounded-xl border border-border bg-background p-5 text-sm text-muted-foreground">
                <GraduationCap
                  className="mr-2 inline size-4 -translate-y-px text-accent-strong"
                  aria-hidden
                />
                Specific eligibility, criteria and any award amounts are
                confirmed by the school on a case-by-case basis.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        overline="Admissions open · 2026"
        title="Let’s find the right support for your child"
        description="Tell us a little about your child and what you're hoping for. Our admissions team will guide you through scholarships, bursaries and next steps."
        primary={{ label: "Apply to NGA", href: "/admissions/apply" }}
        secondary={{ label: "Book a campus visit", href: "/admissions/visit" }}
      />
    </>
  );
}
