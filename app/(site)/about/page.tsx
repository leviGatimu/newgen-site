import type { Metadata } from "next";
import Link from "next/link";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { LinkCard } from "@/components/brand/link-card";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { credentials } from "@/content/home";

export const metadata: Metadata = {
  title: "About NGA",
  description:
    "Who we are: New Generation Academy is a Christ-centred Cambridge international school in Rugando, Kigali — home to Rwanda's first accredited private coding academy and Africa's first International Olympiad in AI hub.",
};

const sections = [
  {
    href: "/about/story",
    title: "Our Story",
    description: "Why NGA was founded, and the milestones that have shaped it.",
    image: "/images/assets/asset22.jpg",
  },
  {
    href: "/about/mission",
    title: "Mission & Vision",
    description: "What we exist to do, and the future we are working towards.",
    image: "/images/nga/feature-2.png",
  },
  {
    href: "/about/values",
    title: "Our Values",
    description: "Faith, excellence, innovation and service — the ground we stand on.",
    image: "/images/assets/asset18.jpg",
  },
  {
    href: "/about/history",
    title: "History",
    description: "A young school already making national and global headlines.",
    image: "/images/assets/asset23.jpg",
  },
  {
    href: "/about/leadership",
    title: "Leadership",
    description: "The people who guide the school and hold its vision.",
    image: "/images/nga/secondary.jpg",
  },
  {
    href: "/about/faculty",
    title: "Faculty",
    description: "Specialist teachers who know every student by name.",
    image: "/images/assets/asset19.jpeg",
  },
  {
    href: "/about/campus",
    title: "Campus",
    description: "Classrooms, labs and learning spaces in Rugando, Kigali.",
    image: "/images/auditorium.jpg",
  },
  {
    href: "/about/achievements",
    title: "Achievements",
    description: "Recognition earned by our students and our school.",
    image: "/images/assets/asset20.jpg",
  },
  {
    href: "/about/careers",
    title: "Careers",
    description: "Teach and work alongside a new generation of leaders.",
    image: "/images/lab-small.jpg",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        overline="About New Generation Academy"
        title="A school for a new generation"
        description="A Christ-centred Cambridge school in Rugando, Kigali — raising thinkers, makers and leaders for Rwanda and the world."
        image="/images/showcase/school-community.jpg"
        imageAlt="The New Generation Academy school community gathered in front of the school building"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Introduction */}
      <Section tone="default" space="md">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>Who we are</Overline>
              <h2 className="mt-6 text-balance text-display-sm text-foreground md:text-display-md">
                Rigour and imagination, held together by character
              </h2>
              <div className="mt-6 flex flex-col gap-4 text-pretty text-lg text-muted-foreground">
                <p>
                  New Generation Academy follows the Cambridge curriculum from
                  Nursery through Secondary, while robotics, AI and coding run
                  through everyday school life rather than sitting on the side.
                </p>
                <p>
                  We are Christ-centred, proudly Rwandan and globally connected —
                  recognised as Africa&rsquo;s first International Olympiad in AI
                  hub, and home to the country&rsquo;s first accredited private
                  coding academy.
                </p>
              </div>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="primary" withArrow>
                  <Link href="/about/story">Read our story</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/admissions/visit">Visit the campus</Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/showcase/3d-printing-team.jpg"
                alt="Two NGA students standing beside 3D printers and their printed models"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Our students"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Facts */}
      <Section tone="deep" space="sm" className="grain overflow-hidden">
        <Container>
          <Reveal stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((c) => (
              <RevealChild key={c.label} className="flex flex-col gap-2">
                <span className="overline text-gold-400">{c.label}</span>
                <span className="font-display text-xl font-semibold leading-tight text-white">
                  {c.value}
                </span>
                <span className="text-sm text-white/55">{c.detail}</span>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Explore */}
      <Section tone="muted" space="md">
        <Container width="wide">
          <SectionHeader
            overline="Explore"
            title="Get to know NGA"
            description="Our history, our people and the place we learn — all in one place."
          />
          <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((s) => (
              <RevealChild key={s.href}>
                <LinkCard {...s} />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Founder */}
      <Section tone="default" space="md">
        <Container width="narrow" className="text-center">
          <Reveal>
            <Overline className="justify-center">A word from our founder</Overline>
            <blockquote className="mt-8 text-balance font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl">
              &ldquo;Training like this was once within reach of only a few. We
              built New Generation Academy so that every gifted child — not just
              a lucky few — has the chance to learn, build and lead.&rdquo;
            </blockquote>
            <p className="mt-6 font-display font-semibold text-foreground">
              Jean-Claude Tuyisenge
            </p>
            <p className="text-sm text-muted-foreground">Founder</p>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="See New Generation Academy for yourself"
        description="The best way to understand a school is to walk through it. Book a visit, meet our teachers and see our students at work."
      />
    </>
  );
}
