import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CalendarDays,
  FileText,
  FolderOpen,
  Mail,
  Phone,
  ScrollText,
  Clock,
  Newspaper,
  type LucideIcon,
} from "lucide-react";
import { getSettings } from "@/lib/data/public";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { LinkCard } from "@/components/brand/link-card";
import { Reveal, RevealChild } from "@/components/motion/reveal";

/*
 * The three portals have no online system behind them yet. Rather than a
 * login form that goes nowhere, each page says so plainly and routes people
 * to what does exist. When a real portal launches, swap `status` for a link.
 */

type Portal = {
  name: string;
  audience: string;
  intro: string;
  links: { href: string; title: string; description: string; icon: LucideIcon }[];
};

const portals: Record<string, Portal> = {
  "student-portal": {
    name: "Student Portal",
    audience: "students",
    intro:
      "An online space for NGA students is on its way. Until it launches, your teachers and form tutor remain the first place to go for timetables, homework and coursework.",
    links: [
      { href: "/resources/calendar", title: "Calendar", description: "Term dates and key events.", icon: CalendarDays },
      { href: "/news/announcements", title: "Announcements", description: "The latest school notices.", icon: Newspaper },
      { href: "/resources/policies", title: "Policies", description: "Conduct, ICT use and more.", icon: ScrollText },
    ],
  },
  "parent-portal": {
    name: "Parent Portal",
    audience: "parents and guardians",
    intro:
      "An online portal for NGA families is on its way. Until it launches, the school office and your child's teachers will keep you informed directly — and everything below is available now.",
    links: [
      { href: "/resources/calendar", title: "Calendar", description: "Term dates and key events.", icon: CalendarDays },
      { href: "/resources/forms", title: "Forms", description: "Consent and administrative forms.", icon: FileText },
      { href: "/admissions/parent-guide", title: "Parent Guide", description: "Everything new families need to know.", icon: FolderOpen },
    ],
  },
  "teacher-portal": {
    name: "Teacher Portal",
    audience: "teaching staff",
    intro:
      "An online portal for NGA staff is on its way. Until it launches, please use the school's existing internal channels, or contact the school office for help.",
    links: [
      { href: "/resources/policies", title: "Policies", description: "School policies and procedures.", icon: ScrollText },
      { href: "/resources/downloads", title: "Downloads", description: "Shared documents.", icon: FolderOpen },
      { href: "/resources/calendar", title: "Calendar", description: "Term dates and key events.", icon: CalendarDays },
    ],
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(portals).map((portal) => ({ portal }));
}

type Props = { params: Promise<{ portal: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const portal = portals[(await params).portal];
  if (!portal) return {};
  return {
    title: portal.name,
    description: `Information about the New Generation Academy ${portal.name} for ${portal.audience}.`,
  };
}

export default async function PortalPage({ params }: Props) {
  const settings = await getSettings();
  const slug = (await params).portal;
  const portal = portals[slug];
  if (!portal) notFound();

  return (
    <>
      <PageHero
        overline="Resources · Portals"
        title={portal.name}
        description={`Online access for NGA ${portal.audience}.`}
        image="/images/assets/asset19.jpeg"
        imageAlt="An NGA computer classroom"
        crumbs={[
          { label: "Resources", href: "/resources" },
          { label: portal.name, href: `/resources/${slug}` },
        ]}
      />

      <Section tone="default" space="md">
        <Container width="narrow">
          <Reveal className="rounded-3xl border border-border bg-card p-8 sm:p-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-3.5 py-1.5 text-xs font-semibold text-gold-700">
              <Clock className="size-3.5" aria-hidden />
              Not yet available online
            </span>
            <h2 className="mt-6 font-display text-2xl font-bold text-foreground sm:text-3xl">
              The {portal.name} is coming soon
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">{portal.intro}</p>

            <div className="mt-8 flex flex-col gap-3 border-t border-border pt-8 text-sm sm:flex-row sm:gap-8">
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center gap-2.5 font-medium text-primary underline-offset-4 hover:underline"
              >
                <Mail className="size-4" aria-hidden />
                {settings.email}
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2.5 font-medium text-primary underline-offset-4 hover:underline"
              >
                <Phone className="size-4" aria-hidden />
                {settings.phone}
              </a>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="muted" space="md">
        <Container>
          <Reveal>
            <Overline>Available now</Overline>
            <h2 className="mt-5 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Useful in the meantime
            </h2>
          </Reveal>
          <Reveal stagger className="mt-10 grid gap-5 md:grid-cols-3">
            {portal.links.map((l) => (
              <RevealChild key={l.href}>
                <LinkCard {...l} />
              </RevealChild>
            ))}
          </Reveal>
          <p className="mt-10 text-sm text-muted-foreground">
            Looking for something else?{" "}
            <Link href="/resources" className="font-medium text-primary underline-offset-4 hover:underline">
              Browse all resources
            </Link>
          </p>
        </Container>
      </Section>
    </>
  );
}
