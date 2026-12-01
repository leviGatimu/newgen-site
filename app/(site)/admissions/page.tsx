import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Baby,
  BookOpen,
  CalendarCheck,
  CircleDollarSign,
  ClipboardList,
  FileText,
  GraduationCap,
  HelpCircle,
  Landmark,
  MapPin,
  MessageCircle,
  PenLine,
  School,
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
  title: "Admissions",
  description:
    "Join New Generation Academy — a Christ-centred Cambridge international school in Rugando, Kigali, welcoming learners from Nursery through Secondary. Here's how to apply.",
};

const steps = [
  {
    icon: MessageCircle,
    title: "Enquire",
    body: "Reach out to our admissions team to tell us about your child and the year group you're interested in.",
  },
  {
    icon: MapPin,
    title: "Visit campus",
    body: "Come and see NGA for yourself — tour our classrooms, robotics and coding labs, and meet our team in Rugando.",
  },
  {
    icon: PenLine,
    title: "Submit application",
    body: "Complete the application form and share the supporting documents we'll guide you through.",
  },
  {
    icon: ClipboardList,
    title: "Assessment & interview",
    body: "Your child takes a friendly, age-appropriate assessment, and we meet together as a family.",
  },
  {
    icon: Sparkles,
    title: "Offer",
    body: "Where there's a good fit and a place available, we extend an offer to join the NGA community.",
  },
  {
    icon: GraduationCap,
    title: "Enrol",
    body: "Confirm your place, complete enrolment, and we welcome your child for their first day.",
  },
];

const yearGroups = [
  {
    icon: Baby,
    title: "Nursery",
    body: "Our earliest years — a warm, play-rich start where curiosity and confidence take root.",
  },
  {
    icon: School,
    title: "Primary",
    body: "Strong foundations in literacy, numeracy and inquiry, with technology woven through everyday learning.",
  },
  {
    icon: BookOpen,
    title: "Lower Secondary",
    body: "A broad, internationally benchmarked Cambridge curriculum that stretches and supports every learner.",
  },
  {
    icon: GraduationCap,
    title: "Upper Secondary",
    body: "Specialised pathways — including Rwanda's first private coding program — preparing students for the world.",
  },
];

const subPages = [
  {
    icon: PenLine,
    title: "Apply",
    body: "Start your application and see what we'll need from you.",
    href: "/admissions/apply",
  },
  {
    icon: FileText,
    title: "Requirements",
    body: "Documents, age guidance and what each year group looks for.",
    href: "/admissions/requirements",
  },
  {
    icon: CircleDollarSign,
    title: "Fees",
    body: "Understand the cost of an NGA education and how payment works.",
    href: "/admissions/fees",
  },
  {
    icon: Landmark,
    title: "Scholarships",
    body: "Support for gifted students who would thrive at NGA.",
    href: "/admissions/scholarships",
  },
  {
    icon: Users,
    title: "Parent Guide",
    body: "Everything families need to know about life and learning at NGA.",
    href: "/admissions/parent-guide",
  },
  {
    icon: HelpCircle,
    title: "FAQs",
    body: "Quick answers to the questions families ask us most.",
    href: "/admissions/faqs",
  },
  {
    icon: CalendarCheck,
    title: "Visit Campus",
    body: "Book a tour and experience NGA in Rugando first-hand.",
    href: "/admissions/visit",
  },
];

export default async function AdmissionsPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHero
        overline="Join New Generation Academy"
        title="Admissions"
        description="We'd love to welcome your family to NGA. A Christ-centred Cambridge education in Rugando, Kigali — built on warmth, high standards and real technology, from Nursery right through Secondary."
        image="/images/nga/secondary.jpg"
        imageAlt="New Generation Academy secondary students on campus"
        crumbs={[{ label: "Admissions", href: "/admissions" }]}
      />

      {/* Intro statement */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>A warm welcome</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                Choosing a school is choosing a community for your child
              </h2>
              <div className="mt-6 flex flex-col gap-4 text-pretty text-lg text-muted-foreground">
                <p>
                  At New Generation Academy we get to know each family
                  personally. Our admissions process is designed to be clear and
                  unhurried — a chance for us to understand your child, and for
                  you to see whether NGA is the right place for them to learn,
                  build and belong.
                </p>
                <p>
                  As a Christ-centred Cambridge international school — Africa's
                  first International Olympiad in AI hub and home to Rwanda's
                  first private coding academy — we hold high standards in one
                  hand and genuine care in the other.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/showcase/3d-printing-team.jpg"
                alt="NGA students learning together on campus"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Welcome to NGA"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* How to apply */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="How to apply"
            title="Your journey to NGA, step by step"
            description="A clear, illustrative overview of how admission works. Exact details are confirmed with our admissions team along the way."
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
          <p className="mt-10 text-sm text-muted-foreground">
            This is a general overview for guidance only — the steps and timing
            for your child are confirmed directly with our admissions team.
          </p>
        </Container>
      </Section>

      {/* Year groups we welcome */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="Year groups we welcome"
            title="From the earliest years to Secondary"
            description="NGA runs the full journey from Nursery through Secondary, with a continuous, internationally benchmarked Cambridge education at its heart."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {yearGroups.map((group) => (
              <RevealChild
                key={group.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-7"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-gold-100 text-gold-700">
                  <group.icon className="size-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {group.title}
                </h3>
                <p className="text-sm text-pretty text-muted-foreground">
                  {group.body}
                </p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Explore admissions — sub-page cards */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Explore admissions"
            title="Everything you need, in one place"
            description="Dive into the details — from applying and requirements to fees, scholarships and booking a visit."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {subPages.map((page) => (
              <RevealChild key={page.href}>
                <Link
                  href={page.href}
                  className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-md"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
                    <page.icon className="size-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {page.title}
                  </h3>
                  <p className="text-sm text-pretty text-muted-foreground">
                    {page.body}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-accent-strong">
                    Learn more
                    <ArrowRight
                      className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </Link>
              </RevealChild>
            ))}
          </Reveal>

          <Reveal delay={0.08} className="mt-12">
            <div className="flex flex-col items-start gap-5 rounded-2xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <p className="font-display text-xl font-bold text-foreground">
                  Have a question first?
                </p>
                <p className="mt-2 text-pretty text-muted-foreground">
                  Our admissions team is happy to help. Email{" "}
                  <a
                    href={`mailto:${settings.email}`}
                    className="link-underline text-accent-strong"
                  >
                    {settings.email}
                  </a>{" "}
                  or call{" "}
                  <a
                    href={`tel:${settings.phone}`}
                    className="link-underline text-accent-strong"
                  >
                    {settings.phone}
                  </a>
                  .
                </p>
              </div>
              <Button asChild variant="primary" withArrow>
                <Link href="/admissions/visit">Book a campus visit</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Let's start the conversation"
        description="Visit our campus in Rugando, meet our team, and see what a Christ-centred, technology-driven education looks like for your child."
      />
    </>
  );
}
