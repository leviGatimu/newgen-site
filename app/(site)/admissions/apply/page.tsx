import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ApplicationForm } from "@/components/sections/forms/application-form";
import {
  ClipboardList,
  CalendarCheck,
  FileText,
  ClipboardCheck,
  Users,
  BadgeCheck,
  Mail,
  Phone,
} from "lucide-react";
import { getSettings } from "@/lib/data/public";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Apply to NGA",
  description:
    "Apply to New Generation Academy in Rugando, Kigali — a step-by-step guide to our Cambridge admissions process, the documents you'll need, and how to start your application for the 2026 academic year.",
};

const steps = [
  {
    icon: ClipboardList,
    title: "Enquire",
    body: "Send us a short enquiry with your child's name, year group of interest and preferred start date. We'll respond with everything you need to begin.",
  },
  {
    icon: CalendarCheck,
    title: "Book a campus visit",
    body: "Tour our Rugando campus, meet our teachers and see a Christ-centred, technology-driven education first-hand before you apply.",
  },
  {
    icon: FileText,
    title: "Submit the application",
    body: "Complete the application form and send it back with your child's supporting documents so we can build a full picture of their learning.",
  },
  {
    icon: ClipboardCheck,
    title: "Assessment & family interview",
    body: "Your child completes an age-appropriate assessment, and we sit down together as a family to make sure NGA is the right fit.",
  },
  {
    icon: BadgeCheck,
    title: "Offer of place",
    body: "Where there is a place available, we'll extend a formal offer outlining the year group, start date and next steps for enrolment.",
  },
  {
    icon: Users,
    title: "Confirm enrolment",
    body: "Accept your offer, complete enrolment, and join the NGA family ahead of your child's first day with us.",
  },
];

const documents = [
  "Completed application form",
  "Child's birth certificate",
  "Recent school reports",
  "Two recent passport photos",
  "Transfer or recommendation letter",
];


export default async function ApplyPage() {
  const settings = await getSettings();
  const enquirySubject = encodeURIComponent("Application enquiry");
  const mailtoHref = `mailto:${settings.email}?subject=${enquirySubject}`;
  return (
    <>
      <PageHero
        overline="Admissions"
        title="Apply to NGA"
        description="Begin your child's journey at New Generation Academy — a Christ-centred, Cambridge school in Rugando, Kigali. Intake for the 2026 academic year is open."
        image="/images/assets/asset11.jpg"
        imageAlt="A young NGA student learning in class"
        crumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Apply", href: "/admissions/apply" },
        ]}
      />

      {/* Intro */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>Welcome</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                A warm, straightforward path to{" "}
                <span className="text-primary">joining our family</span>.
              </h2>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                From Nursery through Secondary, we welcome families who want a
                rigorous Cambridge education grounded in Christ-centred values
                and 21st-century skills — as Africa&rsquo;s first International
                Olympiad in AI hub.
              </p>
              <p className="mt-4 text-pretty text-muted-foreground">
                The process below is designed to be clear and personal. At every
                stage you&rsquo;ll deal with real people who care about your
                child&rsquo;s future — never a faceless portal.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/assets/asset11.jpg"
                alt="A young NGA student learning"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Begin the journey"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* The application process */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            align="center"
            overline="How it works"
            title="The application process"
            description="Six clear steps from first enquiry to your child's first day at NGA."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {steps.map((step, i) => (
              <RevealChild
                key={step.title}
                className="relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
                    <step.icon className="size-5" />
                  </span>
                  <span className="font-display text-3xl font-bold text-border-strong">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm text-pretty text-muted-foreground">
                  {step.body}
                </p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* What you'll need */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative order-last">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/news-3.png"
                alt="NGA students at work"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="What you'll need"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>The checklist</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                What you&rsquo;ll need
              </h2>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                Have these documents ready when you submit your application so we
                can review it without delay.
              </p>
              <ul className="mt-8 flex flex-col gap-3">
                {documents.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                  >
                    <BadgeCheck
                      className="mt-0.5 size-5 shrink-0 text-primary"
                      aria-hidden
                    />
                    <span className="font-medium text-foreground">{doc}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted-foreground">
                For the full breakdown of admissions criteria and year-group
                requirements, see our{" "}
                <Link
                  href="/admissions/requirements"
                  className="font-medium text-foreground link-underline"
                >
                  entry requirements
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Apply online */}
      <Section tone="deep" id="apply-online" className="grain scroll-mt-24 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-1/3 size-[34rem] rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.5), rgba(212,175,55,0.18) 45%, transparent 70%)",
          }}
        />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-32 lg:self-start">
              <Overline className="text-gold-400">Ready when you are</Overline>
              <h2 className="mt-6 text-balance font-display text-display-md font-bold leading-[1.05] tracking-tight text-white">
                Apply online
              </h2>
              <p className="mt-6 max-w-xl text-lead text-pretty text-white/70">
                It takes about five minutes. Our admissions team reviews every
                application and will contact you about a campus visit and
                assessment.
              </p>
              <ul className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/70">
                <li className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0 text-gold-400" aria-hidden />
                  <a href={mailtoHref} className="link-underline">
                    {settings.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-gold-400" aria-hidden />
                  <a href={`tel:${settings.phone}`} className="link-underline">
                    {settings.phone}
                  </a>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-3xl bg-card p-6 shadow-2xl sm:p-10">
                {settings.admissionsOpen ? (
                  <Suspense>
                    <ApplicationForm />
                  </Suspense>
                ) : (
                  <div className="py-6">
                    <p className="font-display text-2xl font-bold text-foreground">
                      Online applications are closed
                    </p>
                    <p className="mt-3 text-pretty text-muted-foreground">
                      We are not taking online applications right now. Please
                      email or call admissions and we will tell you about the
                      next intake.
                    </p>
                    <Button asChild variant="primary" withArrow className="mt-6">
                      <a href={mailtoHref}>Email admissions</a>
                    </Button>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        title="Questions before you apply?"
        description="Our admissions team in Rugando, Kigali is happy to talk through year groups, the Cambridge curriculum and life at NGA."
      />
    </>
  );
}
