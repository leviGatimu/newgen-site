import type { Metadata } from "next";
import Link from "next/link";
import {
  Trophy,
  Music,
  Drama,
  Users,
  Crown,
  HandHeart,
  HeartPulse,
  MessageCircleHeart,
  Images,
  Flame,
  Sparkles,
  Lightbulb,
  Sprout,
  ArrowUpRight,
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
  title: "Student Life",
  description:
    "Life beyond the classroom at New Generation Academy — sport, music, drama, leadership and service that form character in a Christ-centred, Cambridge school in Kigali.",
};

const areas = [
  {
    icon: Trophy,
    title: "Sports",
    blurb: "Teamwork, discipline and joy through movement and competition.",
    href: "/student-life/sports",
  },
  {
    icon: Music,
    title: "Music",
    blurb: "Voice, instrument and ensemble — worship and performance alike.",
    href: "/student-life/music",
  },
  {
    icon: Drama,
    title: "Drama",
    blurb: "Confidence and expression nurtured on and off the stage.",
    href: "/student-life/drama",
  },
  {
    icon: Users,
    title: "Clubs & Societies",
    blurb: "From robotics and coding to debate — curiosity made practical.",
    href: "/student-life/clubs",
  },
  {
    icon: Crown,
    title: "Student Leadership",
    blurb: "Servant leadership, responsibility and a voice that counts.",
    href: "/student-life/leadership",
  },
  {
    icon: HandHeart,
    title: "Community Service",
    blurb: "Using our gifts to bless our neighbours in Kigali and beyond.",
    href: "/student-life/community-service",
  },
  {
    icon: HeartPulse,
    title: "Health & Wellbeing",
    blurb: "Caring for the body so every child can flourish and grow.",
    href: "/student-life/health",
  },
  {
    icon: MessageCircleHeart,
    title: "Counselling",
    blurb: "A listening ear and gentle guidance through every season.",
    href: "/student-life/counselling",
  },
  {
    icon: Images,
    title: "Gallery",
    blurb: "Moments from across our community — captured and celebrated.",
    href: "/student-life/gallery",
  },
];

const rhythms = [
  {
    icon: Flame,
    title: "Faith",
    body: "Mornings begin together — prayer, reflection and worship setting the tone for the day.",
  },
  {
    icon: Sparkles,
    title: "Excellence",
    body: "Lessons that stretch every learner, then practice, rehearsal and training that sharpen their gifts.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    body: "Afternoons in the lab and clubs — robotics, AI and coding where ideas become real.",
  },
  {
    icon: Sprout,
    title: "Service",
    body: "Time set aside to lead, to help and to look beyond ourselves toward our community.",
  },
];

const galleryTeaser = [
  { src: "/images/assets/asset5.jpg", alt: "NGA students together on campus", label: "Together" },
  { src: "/images/assets/asset12.jpg", alt: "Hands-on learning at NGA", label: "Hands-on" },
  { src: "/images/assets/asset18.jpg", alt: "An NGA performance", label: "On stage" },
  { src: "/images/assets/asset23.jpg", alt: "NGA students in the community", label: "In service" },
];

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        overline="Student Life"
        title="Life beyond the classroom"
        description="At New Generation Academy, learning never stops at the lesson bell. Sport, music, leadership and service all play their part in forming character — a holistic, Christ-centred education for the whole child."
        image="/images/assets/asset5.jpg"
        imageAlt="New Generation Academy students together on campus"
        crumbs={[{ label: "Student Life", href: "/student-life" }]}
      />

      {/* Lead intro — image + text */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/showcase/school-community.jpg"
                alt="NGA pupils gathered together outside the school"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Beyond the bell"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>Why it matters</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                Children grow into who they are made to be in the moments between
                lessons.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                A friendship on the pitch, the nerve to step on stage, the
                responsibility of leading a club, the quiet work of serving
                others — these are where faith, confidence and character take
                root. At NGA, life outside the classroom is not an extra. It is
                where so much of the learning happens.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Featured grid of sub-areas */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Explore student life"
            title="Nine ways to belong, grow and shine"
            description="Every learner finds their place at NGA. Explore the activities, support and community that make life here so rich."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {areas.map((area) => (
              <RevealChild key={area.href}>
                <Link
                  href={area.href}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-gold-500/60"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-navy-100 text-navy-800 transition-colors group-hover:bg-gold-100 group-hover:text-gold-700">
                      <area.icon className="size-6" />
                    </span>
                    <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-accent-strong" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-pretty text-muted-foreground">
                    {area.blurb}
                  </p>
                </Link>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* A day at NGA — values rhythm */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="A day at NGA"
            title="Faith, excellence, innovation and service — woven through the day"
            description="Our values are not a poster on the wall. They are the rhythm of everyday life, from the first prayer of the morning to the last club of the afternoon."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {rhythms.map((r) => (
              <RevealChild
                key={r.title}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                  <r.icon className="size-5" />
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {r.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{r.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Gallery teaser */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="In pictures"
            title="A glimpse of life at NGA"
            aside={
              <Button asChild variant="outline" size="lg" withArrow>
                <Link href="/student-life/gallery">View the gallery</Link>
              </Button>
            }
          />
          <Reveal
            stagger
            className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
          >
            {galleryTeaser.map((g) => (
              <RevealChild key={g.src}>
                <Link href="/student-life/gallery" className="block">
                  <ImagePlate
                    src={g.src}
                    alt={g.alt}
                    ratio="portrait"
                    label={g.label}
                    className="ring-1 ring-border transition-transform duration-300 hover:-translate-y-1"
                  />
                </Link>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Come and see life at NGA for yourself"
        description="Visit our campus in Rugando, Kigali and discover how faith, learning and community come together every single day."
      />
    </>
  );
}
