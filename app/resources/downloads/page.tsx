import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  FileDown,
  Receipt,
  Shirt,
  Calendar,
  BookOpen,
  ClipboardList,
  GraduationCap,
  Newspaper,
  FileSpreadsheet,
  FolderOpen,
  Shield,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Downloads | New Generation Academy",
  description:
    "Every key document for NGA families and students in one place — prospectus, fee schedule, term dates, curriculum guides, newsletters and more.",
};

type DocItem = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
  action: "Download" | "View";
};

type DocGroup = {
  overline: string;
  title: string;
  description: string;
  items: DocItem[];
};

const groups: DocGroup[] = [
  {
    overline: "For families",
    title: "Getting to know NGA",
    description:
      "The essentials we share with every family — from your first enquiry through to your child's first morning with us.",
    items: [
      {
        icon: FileText,
        title: "School Prospectus",
        description:
          "Our story, our Christ-centred ethos and a tour of life across Nursery to Secondary.",
        href: "#",
        action: "Download",
      },
      {
        icon: FolderOpen,
        title: "Family Welcome Pack",
        description:
          "Everything new families need to settle in — routines, expectations and who to call.",
        href: "#",
        action: "Download",
      },
      {
        icon: Receipt,
        title: "Fee Schedule",
        description:
          "Current tuition and optional costs for each stage, set out clearly by term.",
        href: "/admissions/fees",
        action: "View",
      },
      {
        icon: Shirt,
        title: "Uniform List",
        description:
          "What to wear and where to find it, with guidance for each year group.",
        href: "#",
        action: "Download",
      },
      {
        icon: Calendar,
        title: "Term Dates",
        description:
          "Term start and end dates, holidays and key events for the academic year.",
        href: "/resources/calendar",
        action: "View",
      },
    ],
  },
  {
    overline: "Academics",
    title: "Curriculum & learning",
    description:
      "How the Cambridge curriculum comes to life at NGA, with guides to support learning at home.",
    items: [
      {
        icon: BookOpen,
        title: "Curriculum Overview",
        description:
          "A stage-by-stage map of what your child learns and why it matters.",
        href: "#",
        action: "Download",
      },
      {
        icon: ClipboardList,
        title: "Recommended Reading Lists",
        description:
          "Carefully chosen titles to nurture a lifelong love of reading at every age.",
        href: "#",
        action: "Download",
      },
      {
        icon: GraduationCap,
        title: "Subject Guides",
        description:
          "Subject-by-subject summaries of content, skills and assessment expectations.",
        href: "#",
        action: "Download",
      },
    ],
  },
  {
    overline: "Newsletters & updates",
    title: "Staying connected",
    description:
      "Regular news from across the school, and a wider look at the year behind us.",
    items: [
      {
        icon: Newspaper,
        title: "Latest Newsletter",
        description:
          "This term's highlights, notices and celebrations from across our community.",
        href: "#",
        action: "Download",
      },
      {
        icon: FileSpreadsheet,
        title: "Annual Report",
        description:
          "A reflection on the year — our pupils' growth, achievements and shared milestones.",
        href: "#",
        action: "Download",
      },
    ],
  },
];

function DocCard({ item }: { item: DocItem }) {
  const Icon = item.icon;
  return (
    <RevealChild as="li" className="flex h-full flex-col rounded-2xl border border-border bg-card p-7">
      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
        <Icon className="size-6" />
      </span>
      <h3 className="mt-6 font-display text-xl font-semibold text-balance text-foreground">
        {item.title}
      </h3>
      <p className="mt-3 flex-1 text-pretty text-muted-foreground">
        {item.description}
      </p>
      <div className="mt-6">
        <Button asChild variant="outline" size="sm" withArrow>
          <Link href={item.href}>
            {item.action === "Download" ? (
              <>
                <FileDown className="size-4" aria-hidden />
                Download
              </>
            ) : (
              "View"
            )}
          </Link>
        </Button>
      </div>
    </RevealChild>
  );
}

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        overline="Resources · Downloads"
        title="Everything in one place"
        description="The documents that matter most to NGA families and students — gathered here so you can find, read and download them in a moment."
        image="/images/auditorium.jpg"
        imageAlt="The auditorium at New Generation Academy"
        crumbs={[{ label: "Resources", href: "/resources" }]}
      />

      <Section tone="default" space="md">
        <Container width="narrow">
          <Reveal>
            <p className="text-lead text-pretty text-muted-foreground">
              From your first enquiry to the rhythm of each term, these are the
              papers we put in parents' hands most often. Browse by what you
              need below — where a document lives on its own page, we'll point
              you straight there.
            </p>
          </Reveal>
        </Container>
      </Section>

      {groups.map((group, index) => (
        <Section
          key={group.title}
          tone={index % 2 === 0 ? "muted" : "default"}
          space="md"
        >
          <Container>
            <SectionHeader
              overline={group.overline}
              title={group.title}
              description={group.description}
            />
            <Reveal
              stagger
              as="ul"
              className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {group.items.map((item) => (
                <DocCard key={item.title} item={item} />
              ))}
            </Reveal>
          </Container>
        </Section>
      ))}

      <Section tone="primary" space="md">
        <Container width="narrow">
          <Reveal className="text-center">
            <Overline className="mb-5 justify-center text-gold-400">
              Kept current
            </Overline>
            <h2 className="text-display-sm text-balance text-primary-foreground md:text-display-md">
              Updated every term
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-primary-foreground/80">
              We refresh these documents each term so you always have the latest
              version. Looking for something to complete or a particular policy?
              You'll find those alongside our forms and policy library.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild variant="onDark" size="lg" withArrow>
                <Link href="/resources/forms">
                  <ClipboardList className="size-4" aria-hidden />
                  Forms to complete
                </Link>
              </Button>
              <Button asChild variant="onDark" size="lg" withArrow>
                <Link href="/resources/policies">
                  <Shield className="size-4" aria-hidden />
                  Policies & guidance
                </Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Still can't find what you need?"
        description="Our admissions team is glad to help — send us a note and we'll get the right document into your hands."
      />
    </>
  );
}
