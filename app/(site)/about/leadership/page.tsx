import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Quote } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { PersonCard } from "@/components/brand/person-card";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getLeadership } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the people who lead New Generation Academy — our founder, principals and senior team guiding a Christ-centred, technology-driven education.",
};

/** Section blurbs for known groups; any new group an admin adds just shows its heading. */
const groupDescriptions: Record<string, string> = {
  "School leadership":
    "The team responsible for academic excellence and daily life across our schools.",
  "Operations & pastoral care":
    "The people who keep NGA running and who care for every student's wellbeing.",
};

export default async function LeadershipPage() {
  const { founder, groups } = await getLeadership();
  const leadershipGroups = groups.map((g) => ({
    ...g,
    description: groupDescriptions[g.heading],
  }));
  return (
    <>
      <PageHero
        overline="About New Generation Academy"
        title="The people who lead NGA"
        description="A team of educators and leaders united by one belief: that rigour and care belong together."
        image="/images/assets/asset22.jpg"
        imageAlt="The New Generation Academy community"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Founder spotlight */}
      {founder && (
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal className="relative mx-auto w-full max-w-sm">
              <div aria-hidden className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] shadow-lg ring-1 ring-border">
                {founder.image ? (
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 35vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="grain absolute inset-0 grid place-items-center bg-navy-900 font-display text-6xl font-bold text-gold-400">
                    {founder.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <Overline>Office of the founder</Overline>
              <Quote className="mt-6 size-9 text-accent" aria-hidden />
              <blockquote className="mt-4 text-balance font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl">
                Every gifted child — not just a lucky few — deserves the chance to
                learn, build and lead.
              </blockquote>
              <p className="mt-6 max-w-xl text-pretty text-muted-foreground">
                {founder.bio}
              </p>
              <div className="mt-7">
                <p className="font-display text-lg font-bold text-foreground">
                  {founder.name}
                </p>
                <p className="text-sm text-muted-foreground">{founder.role}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
      )}

      {/* Leadership groups */}
      {leadershipGroups.map((group, gi) => (
        <Section key={group.heading} tone={gi % 2 === 0 ? "muted" : "default"}>
          <Container width="wide">
            <SectionHeader overline={gi === 0 ? "Our team" : undefined} title={group.heading} description={group.description} />
            <Reveal stagger className="mt-14 grid grid-cols-2 gap-6 sm:gap-7 lg:grid-cols-4">
              {group.people.map((person) => (
                <RevealChild key={person.name}>
                  <PersonCard person={person} />
                </RevealChild>
              ))}
            </Reveal>
          </Container>
        </Section>
      ))}

      {/* Join the team */}
      <Section tone="default" space="md">
        <Container>
          <Reveal className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Want to join our team?
              </h3>
              <p className="mt-2 max-w-xl text-pretty text-muted-foreground">
                We&rsquo;re always looking for educators and innovators who share
                our mission. Explore current opportunities at NGA.
              </p>
            </div>
            <Button asChild variant="primary" size="lg" withArrow className="shrink-0">
              <Link href="/about/careers">View careers</Link>
            </Button>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Come and meet the team"
        description="The best way to know NGA is to visit. Book a campus tour and meet the people behind our school."
      />
    </>
  );
}
