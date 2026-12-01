import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { EventCard } from "@/components/brand/event-card";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getEvents } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Events",
  description:
    "What's on at New Generation Academy — open days, showcases, robotics demos and community gatherings on our Rugando campus in Kigali.",
};

/** "Upcoming" depends on the clock, so regenerate hourly as well as on edit. */
export const revalidate = 3600;

export default async function EventsPage() {
  const { upcoming: upcomingEvents } = await getEvents();
  return (
    <>
      <PageHero
        overline="News & events"
        title="Events"
        description="What's on at NGA — open days, innovation showcases, robotics demos and community gatherings across the school year."
        image="/images/auditorium.jpg"
        imageAlt="Students and families gathered at a New Generation Academy assembly"
        crumbs={[
          { label: "News", href: "/news" },
          { label: "Events", href: "/news/events" },
        ]}
      />

      {/* Intro */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>Come and see for yourself</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground md:text-display-md">
                There&rsquo;s always something happening at NGA
              </h2>
              <div className="mt-6 flex flex-col gap-4 text-pretty text-lg text-muted-foreground">
                <p>
                  From open days and parent evenings to robotics demos and our
                  end-of-year carol service, our calendar is the best way to
                  experience the life of the school — the learning, the building
                  and the community behind it.
                </p>
                <p>
                  Browse what&rsquo;s coming up below, then book a visit to join
                  us in person on our campus in Rugando, Kigali.
                </p>
              </div>
            </Reveal>
            <Reveal
              delay={0.08}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 sm:p-10"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-navy-100 text-navy-800">
                <CalendarDays className="size-6" />
              </span>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Planning ahead
              </h3>
              <p className="text-pretty text-muted-foreground">
                Dates are indicative — please check back for confirmed times, or
                contact our admissions team and we&rsquo;ll let you know the next
                opportunity to visit.
              </p>
              <Button asChild variant="outline" withArrow className="mt-2 self-start">
                <Link href="/admissions/visit">Plan a visit</Link>
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Upcoming events */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="On the calendar"
            title="Upcoming events"
            description="What's coming up across the school year."
          />
          {upcomingEvents.length === 0 && (
            <p className="mt-12 text-muted-foreground">
              No upcoming events are scheduled right now — check back soon.
            </p>
          )}
          <Reveal stagger className="mt-16 grid gap-5 lg:grid-cols-2">
            {upcomingEvents.map((event) => (
              <RevealChild key={`${event.date.year}-${event.date.month}-${event.title}`}>
                <EventCard event={event} />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Plan a visit band */}
      <Section tone="default">
        <Container>
          <Reveal className="flex flex-col items-start gap-8 rounded-2xl border border-border bg-card p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Overline>Visit New Generation Academy</Overline>
              <h2 className="mt-5 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground">
                Can&rsquo;t make an event? Plan a private visit
              </h2>
              <p className="mt-5 flex items-center gap-2 text-pretty text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-accent-strong" aria-hidden />
                Main Campus, Rugando, Kigali
              </p>
            </div>
            <Button asChild size="lg" withArrow className="shrink-0">
              <Link href="/admissions/visit">Book a campus visit</Link>
            </Button>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Join us at the next New Generation event"
        description="Open days, showcases and demos run throughout the year. Visit our campus in Rugando, meet our team, and see a Christ-centred, technology-driven education up close."
      />
    </>
  );
}
