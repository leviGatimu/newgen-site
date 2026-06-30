import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  CircleDot,
  HeartPulse,
  Medal,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Volleyball,
  Waves,
  Zap,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sport & Athletics",
  description:
    "Sport at New Generation Academy builds teamwork, discipline and character — a healthy, Christ-centred education that nurtures body, soul and spirit.",
};

const sports = [
  {
    icon: CircleDot,
    title: "Football",
    body: "The heartbeat of campus play — small-sided games and squad sessions that build vision, control and teamwork.",
  },
  {
    icon: Activity,
    title: "Basketball",
    body: "Fast, coordinated and full of energy — learners develop spatial awareness, communication and quick decision-making.",
  },
  {
    icon: Volleyball,
    title: "Volleyball",
    body: "A game of trust and timing, where every point depends on reading teammates and moving together.",
  },
  {
    icon: Zap,
    title: "Athletics & Track",
    body: "Sprints, distance and field events that help each child discover their own pace, strength and personal best.",
  },
  {
    icon: Medal,
    title: "Table Tennis",
    body: "Focus, reflex and patience in a fast indoor game — accessible to every learner, whatever the weather.",
  },
  {
    icon: Waves,
    title: "Swimming & Water Confidence",
    body: "Water safety and confidence as a foundation for an active, healthy life beyond the classroom.",
  },
];

const valuesThroughSport = [
  {
    icon: ShieldCheck,
    title: "Discipline",
    body: "Turning up, training well and giving honest effort — habits that carry from the field into the classroom.",
  },
  {
    icon: HeartPulse,
    title: "Resilience",
    body: "Learning to lose graciously, recover and try again — the quiet strength that growth is built on.",
  },
  {
    icon: Users,
    title: "Sportsmanship",
    body: "Respect for teammates, opponents and officials — humility in victory and grace in defeat.",
  },
];

export default function SportsPage() {
  return (
    <>
      <PageHero
        overline="Student Life · Sports"
        title="Sport, teamwork and character"
        description="On the field and on the court, NGA learners grow in body, soul and spirit — discovering discipline, joy and the strength that comes from playing for one another."
        image="/images/assets/asset10.jpeg"
        imageAlt="New Generation Academy students active on campus"
        crumbs={[{ label: "Student Life", href: "/student-life" }]}
      />

      {/* Lead intro */}
      <Section tone="default">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>A balanced education</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground md:text-display-md">
                We believe a healthy body supports{" "}
                <span className="text-primary">a sharp mind and a steady spirit</span>{" "}
                — so sport is woven through everyday life at NGA.
              </p>
              <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
                Movement, play and teamwork are part of a holistic, Christ-centred
                education. Whether a child is chasing a personal best or learning to
                pass to a teammate, sport teaches lessons that the classroom alone
                cannot — patience, courage, and care for the people beside you.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Sports offered */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="What we play"
            title="Sport for every learner"
            description="A broad, inclusive programme that invites every child to move, compete and belong — from first attempts to growing confidence."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {sports.map((s) => (
              <RevealChild
                key={s.title}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                  <s.icon className="size-5" />
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{s.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* PE in the curriculum / fixtures — image + text band */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Physical education"
                seed={2}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>In the curriculum</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Physical education for every age group
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                From our youngest learners in Nursery through to Secondary, structured
                PE lessons build fundamental movement, coordination and a lifelong love
                of being active. Sessions are age-appropriate and encouraging, so each
                child can take part and progress at their own pace.
              </p>
              <ul className="mt-8 flex flex-col gap-4">
                {[
                  "Guided PE woven into the weekly timetable, Nursery to Secondary.",
                  "House activities and friendly inter-school fixtures that build belonging.",
                  "Coaching that values effort and growth as much as the final score.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-pretty text-muted-foreground"
                  >
                    <Trophy
                      className="mt-1 size-5 shrink-0 text-accent-strong"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <Button asChild variant="outline" size="lg" withArrow>
                  <Link href="/student-life">Explore student life</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Facilities — text + image band (reversed) */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal delay={0.08} className="order-2 lg:order-1">
              <Overline>Where we play</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Space to run, train and grow together
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Our Rugando campus gives learners room to move — open ground for team
                games, courts for indoor play and the simple joy of shared activity at
                break and after school. Sport here is about participation first: every
                child invited in, every effort celebrated.
              </p>
            </Reveal>
            <Reveal className="order-1 lg:order-2">
              <ImagePlate
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="On the field"
                seed={4}
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Values through sport */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 size-[34rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.45), transparent 65%)",
          }}
        />
        <Container className="relative">
          <Reveal className="max-w-2xl">
            <Overline className="text-gold-400">Character on the field</Overline>
            <h2 className="mt-5 text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-white md:text-display-md">
              Values learned in the game, lived for life
            </h2>
            <p className="mt-6 text-pretty text-lg text-white/70">
              Sport is one of the truest classrooms for character. In wins and losses
              alike, our learners practise the values at the heart of NGA.
            </p>
          </Reveal>
          <Reveal
            stagger
            className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3"
          >
            {valuesThroughSport.map((v) => (
              <RevealChild
                key={v.title}
                className="flex flex-col gap-4 bg-navy-950 p-8 lg:p-10"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-gold-500 text-navy-900">
                  <v.icon className="size-6" />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  {v.title}
                </h3>
                <p className="text-pretty text-white/60">{v.body}</p>
              </RevealChild>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="mt-12 flex items-center gap-3 text-white/70">
            <Sparkles className="size-5 shrink-0 text-gold-400" aria-hidden />
            <p className="text-pretty">
              Excellence, service and faith — the same values we carry from the
              classroom onto the field.
            </p>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Come and see sport at NGA"
        description="Visit our campus in Rugando, Kigali and discover how teamwork, discipline and joy shape everyday life for our learners."
      />
    </>
  );
}
