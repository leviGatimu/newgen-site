import type { Metadata } from "next";
import Link from "next/link";
import {
  Receipt,
  Wallet,
  CheckCircle2,
  Mail,
  Phone,
  Sparkles,
  BookOpen,
  Cpu,
  Info,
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
  title: "Tuition & Fees",
  description:
    "Tuition and fees at New Generation Academy vary by stage. The full, current fee schedule is available on request from our admissions office.",
};


const stages = [
  {
    name: "Nursery",
    detail: "Early years foundation — play-based, Christ-centred learning.",
  },
  {
    name: "Primary",
    detail: "Cambridge Primary — literacy, numeracy and discovery.",
  },
  {
    name: "Lower Secondary",
    detail: "Cambridge Lower Secondary — broad academic foundations.",
  },
  {
    name: "Upper Secondary",
    detail: "Cambridge IGCSE pathway and advanced STEM specialisation.",
  },
];

const included = [
  {
    icon: BookOpen,
    title: "Core tuition",
    body: "Day-to-day teaching across the full Cambridge curriculum, delivered by our subject specialists.",
  },
  {
    icon: Sparkles,
    title: "Curriculum resources",
    body: "Cambridge-aligned learning materials and classroom resources that support every stage.",
  },
  {
    icon: Cpu,
    title: "Innovation Hub & labs",
    body: "Access to our science labs, ICT suites and Innovation Hub for robotics, coding and project work.",
  },
  {
    icon: CheckCircle2,
    title: "Pastoral & faith care",
    body: "Christ-centred pastoral support, mentoring and character formation woven through school life.",
  },
];

const billedSeparately = [
  "Transport",
  "Meals",
  "Uniform",
  "External examination fees",
];

export default async function FeesPage() {
  const settings = await getSettings();
  const feeRequestSubject = encodeURIComponent("Fee schedule request");
  const feeMailto = `mailto:${settings.email}?subject=${feeRequestSubject}`;
  return (
    <>
      <PageHero
        overline="Admissions"
        title="Tuition & fees"
        description="A transparent, stage-by-stage approach to fees — with the full, current schedule available on request from our admissions office."
        image="/images/lab-main.jpg"
        imageAlt="Students working in the New Generation Academy science lab"
        crumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Fees", href: "/admissions/fees" },
        ]}
      />

      {/* Intro */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>How our fees work</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                Fees vary by stage — and the{" "}
                <span className="text-primary">full schedule</span> is always
                available on request.
              </h2>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                New Generation Academy is a Christ-centred Cambridge school in
                Rugando, Kigali, serving learners from Nursery through Secondary.
                Tuition is set by stage to reflect the resources, facilities and
                specialist teaching each year group receives.
              </p>
              <p className="mt-5 text-pretty text-lg text-muted-foreground">
                Rather than publish figures that change between academic years,
                we share the complete, current fee schedule directly with
                families. All amounts are confirmed by our admissions office so
                you always have accurate, up-to-date information.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/lab-small.jpg"
                alt="An NGA learner at work in the Innovation Hub"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Learning at NGA"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Fee structure at a glance */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            align="center"
            overline="Fee structure at a glance"
            title="A schedule for every stage"
            description="Each stage carries its own fee. Use the panel below to see what's included, then request the official schedule for current amounts."
          />

          <Reveal className="mx-auto mt-16 max-w-4xl">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              {/* Header row */}
              <div className="hidden items-center justify-between gap-4 border-b border-border bg-navy-950 px-7 py-5 text-white sm:flex">
                <span className="overline text-gold-400">Stage</span>
                <span className="overline text-gold-400">Tuition</span>
              </div>
              <ul>
                {stages.map((stage) => (
                  <li
                    key={stage.name}
                    className="flex flex-col gap-3 border-b border-border px-7 py-6 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400">
                        <Receipt className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-foreground">
                          {stage.name}
                        </h3>
                        <p className="mt-1 text-sm text-pretty text-muted-foreground">
                          {stage.detail}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-gold-500/40 bg-gold-400/10 px-4 py-1.5 text-sm font-medium text-accent-strong sm:self-center">
                      <Wallet className="size-4" aria-hidden />
                      On request
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-accent-strong" aria-hidden />
              Amounts are shown as &ldquo;on request&rdquo; here and confirmed in
              writing by the admissions office. Fees are reviewed each academic
              year.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* What's included */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="What's included"
            title="What tuition covers"
            description="Core tuition includes the essentials of a New Generation Academy education. Some additional items may be billed separately."
          />

          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {included.map((item) => (
              <RevealChild
                key={item.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
                  <item.icon className="size-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-pretty text-muted-foreground">
                  {item.body}
                </p>
              </RevealChild>
            ))}
          </Reveal>

          <Reveal className="mt-10 rounded-2xl border border-border bg-muted p-8 sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400">
                <Info className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  Items that may be billed separately
                </h3>
                <p className="mt-2 text-pretty text-muted-foreground">
                  Depending on the options a family chooses, some services sit
                  outside core tuition. These are detailed in the official fee
                  schedule:
                </p>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {billedSeparately.map((label) => (
                    <li
                      key={label}
                      className="inline-flex items-center rounded-full border border-border-strong bg-background px-4 py-1.5 text-sm font-medium text-foreground"
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* How to request the fee schedule */}
      <Section tone="deep" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/2 size-[30rem] -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.5), transparent 65%)",
          }}
        />
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline className="text-gold-400">
                How to request the fee schedule
              </Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-white md:text-display-md">
                Get the full, current fees in writing.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-white/70">
                Send us a quick message and our admissions office will share the
                complete fee schedule for your child&rsquo;s stage, along with
                payment terms and any items billed separately. Every figure is
                confirmed by the admissions office.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
                <p className="font-display text-xl font-semibold text-white">
                  Request the fee schedule
                </p>
                <p className="mt-2 text-sm text-white/60">
                  We typically respond within two working days.
                </p>

                <div className="mt-7 flex flex-col gap-3">
                  <Button asChild variant="accent" size="lg" withArrow>
                    <a href={feeMailto}>Email admissions</a>
                  </Button>
                  <Button asChild variant="onDark" size="lg">
                    <a href={`tel:${settings.phone}`}>Call the office</a>
                  </Button>
                </div>

                <ul className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/70">
                  <li className="flex items-center gap-3">
                    <Mail className="size-4 shrink-0 text-gold-400" aria-hidden />
                    <a href={feeMailto} className="link-underline">
                      {settings.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="size-4 shrink-0 text-gold-400" aria-hidden />
                    <a
                      href={`tel:${settings.phone}`}
                      className="link-underline"
                    >
                      {settings.phone}
                    </a>
                  </li>
                </ul>

                <p className="mt-6 text-xs text-white/50">
                  Subject line &ldquo;Fee schedule request&rdquo; helps us route
                  your message to the right team.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        overline="Admissions open · 2026"
        title="Ready to take the next step?"
        description="Request the fee schedule, book a campus visit in Rugando, or start your application — our admissions team is here to help."
      />
    </>
  );
}
