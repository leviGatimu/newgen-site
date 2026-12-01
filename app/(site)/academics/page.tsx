import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpenCheck,
  CalendarDays,
  ClipboardCheck,
  ListChecks,
  Lightbulb,
  Users,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { PageHero } from "@/components/brand/page-hero";
import { LinkCard } from "@/components/brand/link-card";
import { Timeline } from "@/components/brand/timeline";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { journey } from "@/content/home";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Academics at New Generation Academy: the Cambridge curriculum from Nursery through Secondary — Primary, Lower Secondary and IGCSE — with technology and making woven through every stage.",
};

const stages = [
  {
    href: "/academics/primary",
    title: "Primary · Ages 6–11",
    description: "Foundational literacy, numeracy and inquiry, with early coding and making.",
    image: "/images/assets/asset11.jpg",
  },
  {
    href: "/academics/lower-secondary",
    title: "Lower Secondary · Ages 11–14",
    description: "Breadth and depth across the curriculum, and the Innovation Hub in full swing.",
    image: "/images/assets/asset20.jpg",
  },
  {
    href: "/academics/upper-secondary",
    title: "Upper Secondary · Ages 14–16",
    description: "Cambridge IGCSE — qualifications recognised by universities worldwide.",
    image: "/images/assets/asset21.jpg",
  },
];

const pathways = [
  {
    href: "/codingacademy",
    title: "Coding Academy · Senior 4–6",
    description:
      "Software Programming & Embedded Systems, plus robotics: the national trade programme, now at NGA.",
    image: "/images/showcase/drone-team.jpg",
  },
  {
    href: "/academics/departments",
    title: "Sciences · Senior 4–6",
    description:
      "An upper-secondary sciences pathway for students heading towards science, medicine and engineering.",
    image: "/images/blog/blog4.jpg",
  },
];

const howWeTeach = [
  {
    href: "/academics/cambridge",
    title: "The Cambridge curriculum",
    description: "What the Cambridge Pathway is, and why we chose it.",
    icon: BookOpenCheck,
  },
  {
    href: "/academics/philosophy",
    title: "Learning philosophy",
    description: "High standards, genuine care, and learning by making.",
    icon: Lightbulb,
  },
  {
    href: "/academics/departments",
    title: "Departments",
    description: "The subject teams behind every lesson.",
    icon: Users,
  },
  {
    href: "/academics/assessment",
    title: "Assessment",
    description: "How we track progress and report it to families.",
    icon: ClipboardCheck,
  },
  {
    href: "/resources/calendar",
    title: "Academic calendar",
    description: "Terms, holidays and key dates in the school year.",
    icon: CalendarDays,
  },
  {
    href: "/admissions/requirements",
    title: "Entry requirements",
    description: "What each stage asks of new students.",
    icon: ListChecks,
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        overline="Academics"
        title="A Cambridge education, from first steps to IGCSE"
        description="One continuous pathway from Nursery through Secondary — rigorous, internationally benchmarked, and taught with care."
        image="/images/blog/blog4.jpg"
        imageAlt="NGA students in lab coats building robots together"
        crumbs={[{ label: "Academics", href: "/academics" }]}
      />

      {/* Journey */}
      <Section tone="default" space="md">
        <Container>
          <SectionHeader
            align="center"
            overline="The NGA journey"
            title="One school, every stage"
            description="Children can grow with us from their earliest years all the way through Secondary — each stage building deliberately on the last."
          />
          <div className="mx-auto mt-16 max-w-4xl">
            <Timeline steps={journey} />
          </div>
        </Container>
      </Section>

      {/* Stages */}
      <Section tone="muted" space="md">
        <Container width="wide">
          <SectionHeader
            overline="Our programmes"
            title="Explore each stage"
            aside={
              <Button asChild variant="outline" withArrow>
                <Link href="/academics/cambridge">About Cambridge</Link>
              </Button>
            }
          />
          <h3 className="mt-14 overline text-accent-strong">Cambridge stages</h3>
          <Reveal stagger className="mt-6 grid gap-5 md:grid-cols-3">
            {stages.map((s) => (
              <RevealChild key={s.href}>
                <LinkCard {...s} />
              </RevealChild>
            ))}
          </Reveal>

          <h3 className="mt-16 overline text-accent-strong">After O-Level · Senior 4–6</h3>
          <Reveal stagger className="mt-6 grid gap-5 md:grid-cols-2">
            {pathways.map((s) => (
              <RevealChild key={s.href}>
                <LinkCard {...s} />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* How we teach */}
      <Section tone="default" space="md">
        <Container width="wide">
          <SectionHeader
            overline="How we teach"
            title="Behind every lesson"
            description="The curriculum, the people and the thinking that shape learning at NGA."
          />
          <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {howWeTeach.map((s) => (
              <RevealChild key={s.href}>
                <LinkCard {...s} />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Find the right starting point for your child"
        description="Tell us your child's age and current school, and our admissions team will talk you through the stage and year group that fits."
      />
    </>
  );
}
