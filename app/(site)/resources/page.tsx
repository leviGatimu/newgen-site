import type { Metadata } from "next";
import {
  CalendarDays,
  FileText,
  FolderOpen,
  GraduationCap,
  Presentation,
  ScrollText,
  Users,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { PageHero } from "@/components/brand/page-hero";
import { LinkCard } from "@/components/brand/link-card";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Resources for New Generation Academy families, students and staff — downloads, forms, school policies, the academic calendar and portal information.",
};

const documents = [
  {
    href: "/resources/downloads",
    title: "Downloads",
    description: "Prospectus, guides and documents to keep.",
    icon: FolderOpen,
  },
  {
    href: "/resources/forms",
    title: "Forms",
    description: "Applications, consent and administrative forms.",
    icon: FileText,
  },
  {
    href: "/resources/policies",
    title: "Policies",
    description: "How the school runs — safeguarding, conduct and more.",
    icon: ScrollText,
  },
  {
    href: "/resources/calendar",
    title: "Calendar",
    description: "Term dates, holidays and key events in the school year.",
    icon: CalendarDays,
  },
];

const portals = [
  {
    href: "/resources/student-portal",
    title: "Student Portal",
    description: "For NGA students.",
    icon: GraduationCap,
  },
  {
    href: "/resources/parent-portal",
    title: "Parent Portal",
    description: "For parents and guardians.",
    icon: Users,
  },
  {
    href: "/resources/teacher-portal",
    title: "Teacher Portal",
    description: "For NGA teaching staff.",
    icon: Presentation,
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        overline="Resources"
        title="Everything in one place"
        description="Documents, forms, policies and dates for NGA families, students and staff."
        image="/images/nga/event-inauguration.png"
        imageAlt="NGA students presenting projects to guests in the Innovation Hub"
        crumbs={[{ label: "Resources", href: "/resources" }]}
      />

      <Section tone="default" space="md">
        <Container width="wide">
          <SectionHeader
            overline="Documents"
            title="Find what you need"
            description="The most-requested school documents and information."
          />
          <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {documents.map((d) => (
              <RevealChild key={d.href}>
                <LinkCard {...d} />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section tone="muted" space="md">
        <Container width="wide">
          <SectionHeader
            overline="Portals"
            title="Online portals"
            description="Information for students, parents and teachers about portal access."
          />
          <Reveal stagger className="mt-14 grid gap-5 md:grid-cols-3">
            {portals.map((p) => (
              <RevealChild key={p.href}>
                <LinkCard {...p} />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      <CTASection
        overline="Can't find something?"
        title="We're happy to help"
        description="If a document or piece of information isn't here, contact the school office and we'll point you to it."
        primary={{ label: "Contact the school", href: "/contact" }}
        secondary={{ label: "Read the FAQs", href: "/admissions/faqs" }}
      />
    </>
  );
}
