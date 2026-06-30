import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarDays,
  Sun,
  Leaf,
  Snowflake,
  GraduationCap,
  Users,
  BookOpen,
  Trophy,
  PartyPopper,
  Bell,
  Flag,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Academic Calendar | New Generation Academy",
  description:
    "How the school year unfolds at New Generation Academy — a three-term Cambridge year of learning, growth and celebration. See the rhythm of our terms and key moments, then check the latest published dates.",
};

const terms = [
  {
    icon: Sun,
    label: "First term",
    name: "Term 1",
    summary:
      "A warm welcome back. New pupils settle in, classes are oriented for the year ahead, and early assessments help teachers know each child well — all anchored in our daily life of worship, character and care.",
  },
  {
    icon: Leaf,
    label: "Second term",
    name: "Term 2",
    summary:
      "The heart of the year. Pupils dig deeper into the Cambridge curriculum through projects, showcases and house activities, with parent–teacher meetings keeping families close to each child's progress.",
  },
  {
    icon: Snowflake,
    label: "Third term",
    name: "Term 3",
    summary:
      "A season of consolidation and celebration. Examinations and end-of-year assessments give way to performances, prize-giving and thanksgiving as we mark all God has grown in our pupils.",
  },
];

const moments = [
  {
    icon: Bell,
    title: "New term & orientation",
    description:
      "Each term opens with a gentle return — welcoming new families and setting the tone for the weeks ahead.",
    href: null,
  },
  {
    icon: Users,
    title: "Parent–teacher meetings",
    description:
      "Regular conversations that keep home and school working together for every child.",
    href: null,
  },
  {
    icon: GraduationCap,
    title: "Innovation & science showcases",
    description:
      "Pupils present their curiosity and problem-solving across our innovation programme.",
    href: "/innovation",
  },
  {
    icon: Trophy,
    title: "Sports & house events",
    description:
      "House competitions and sports days that build teamwork, resilience and joy.",
    href: "/student-life/sports",
  },
  {
    icon: PartyPopper,
    title: "Arts & music performances",
    description:
      "Concerts, drama and creative evenings where every voice and talent is celebrated.",
    href: null,
  },
  {
    icon: BookOpen,
    title: "Examinations",
    description:
      "Assessment windows that mark progress and prepare pupils for Cambridge milestones.",
    href: null,
  },
  {
    icon: Flag,
    title: "Community & service days",
    description:
      "Opportunities to serve our neighbours in Kigali and live out a faith that loves in action.",
    href: null,
  },
  {
    icon: CalendarCheck,
    title: "End-of-year celebration",
    description:
      "Prize-giving and thanksgiving that honour growth in learning and character alike.",
    href: null,
  },
];

export default function CalendarPage() {
  return (
    <>
      <PageHero
        overline="Resources · Calendar"
        title="The school year at a glance"
        description="Our academic year moves through three terms of steady learning, growth and celebration. Here's the rhythm families can expect — and where to find the latest published dates."
        image="/images/auditorium.jpg"
        imageAlt="The New Generation Academy auditorium ready for a school gathering"
        crumbs={[{ label: "Resources", href: "/resources" }]}
      />

      {/* Lead intro */}
      <Section tone="default" space="md">
        <Container width="narrow">
          <Reveal>
            <Overline className="mb-5">A three-term year</Overline>
            <h2 className="text-display-sm text-balance text-foreground md:text-display-md">
              A rhythm of learning, rest and celebration
            </h2>
            <p className="mt-6 text-lead text-pretty text-muted-foreground">
              Like many Cambridge and Rwandan schools, New Generation Academy
              runs its year across three terms, each with its own focus and
              flow. The structure below describes that rhythm rather than fixed
              dates — every academic year is a little different.
            </p>
            <p className="mt-4 text-pretty text-muted-foreground">
              For the exact term dates, holidays and key events of the current
              year, please check the latest published calendar on our{" "}
              <Link href="/resources/downloads" className="link-underline text-accent-strong">
                downloads page
              </Link>
              , or reach out through our{" "}
              <Link href="/contact" className="link-underline text-accent-strong">
                contact page
              </Link>{" "}
              with any questions — we're always glad to help.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* The three terms */}
      <Section tone="muted" space="lg">
        <Container>
          <SectionHeader
            overline="The academic year"
            title="Three terms, one journey"
            description="What each term typically holds. Specific dates vary year to year, so treat these as the shape of the year rather than a schedule."
          />
          <Reveal
            stagger
            className="mt-14 grid gap-6 md:grid-cols-3"
          >
            {terms.map((term) => {
              const Icon = term.icon;
              return (
                <RevealChild
                  key={term.name}
                  className="flex flex-col rounded-2xl border border-border bg-card p-8"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <Overline className="mt-6" marker={false}>
                    {term.label}
                  </Overline>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
                    {term.name}
                  </h3>
                  <p className="mt-4 text-pretty text-muted-foreground">
                    {term.summary}
                  </p>
                </RevealChild>
              );
            })}
          </Reveal>
        </Container>
      </Section>

      {/* Key moments band */}
      <Section tone="default" space="lg">
        <Container>
          <SectionHeader
            align="center"
            overline="Across the year"
            title="Key moments through the year"
            description="The recurring rhythms that shape life at NGA. These return each year — the dates are confirmed in the published calendar."
          />
          <Reveal
            stagger
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {moments.map((moment) => {
              const Icon = moment.icon;
              const inner = (
                <>
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-navy-100 text-navy-800">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                    {moment.title}
                  </h3>
                  <p className="mt-2 text-sm text-pretty text-muted-foreground">
                    {moment.description}
                  </p>
                  {moment.href && (
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-strong">
                      Learn more
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  )}
                </>
              );
              return (
                <RevealChild key={moment.title}>
                  {moment.href ? (
                    <Link
                      href={moment.href}
                      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-border-strong"
                    >
                      {inner}
                    </Link>
                  ) : (
                    <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-7">
                      {inner}
                    </div>
                  )}
                </RevealChild>
              );
            })}
          </Reveal>
        </Container>
      </Section>

      {/* Find the dates band */}
      <Section tone="primary" space="md">
        <Container width="narrow" className="text-center">
          <Reveal>
            <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/10 text-gold-400">
              <CalendarDays className="size-7" aria-hidden />
            </span>
            <h2 className="mt-6 text-balance font-display text-display-sm font-bold text-primary-foreground md:text-display-md">
              Looking for the actual dates?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-primary-foreground/80">
              Upcoming dated events live on our events page, and the full
              printable term calendar is ready to download whenever you need it.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg" withArrow>
                <Link href="/news/events">See upcoming events</Link>
              </Button>
              <Button asChild variant="onDark" size="lg">
                <Link href="/resources/downloads">Download the calendar</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Plan the year with us"
        description="From the first day of term to the final celebration, every season at NGA is shaped to help your child flourish. We'd love to welcome your family."
      />
    </>
  );
}
