import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Compass, Flame, HandHeart, Sparkles, Target } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How New Generation Academy grew into a Christ-centred Cambridge school and Rwanda's first private coding academy — and Africa's first International Olympiad in AI hub.",
};

const values = [
  {
    icon: Flame,
    title: "Faith",
    body: "A Christ-centred community grounded in ethical, values-led education.",
  },
  {
    icon: Sparkles,
    title: "Excellence",
    body: "An internationally benchmarked Cambridge curriculum, taught with care.",
  },
  {
    icon: Compass,
    title: "Innovation",
    body: "Robotics, AI and coding woven through everyday learning.",
  },
  {
    icon: HandHeart,
    title: "Service",
    body: "Nurturing young people to transform the community around them.",
  },
];

const milestones = [
  {
    year: "2024",
    title: "Leading AI education in Rwanda",
    body: "NGA hosted a delegation from UNESCO, Bulgaria and Rwanda's Ministry of ICT & Innovation — recognised as Africa's first International Olympiad in AI hub.",
  },
  {
    year: "2025",
    title: "Ambassador for Robotics 4 Youth",
    body: "We partnered with the Ministry of ICT & Innovation and GIZ to build a robotic maker laboratory and champion the national robotics programme for young people.",
  },
  {
    year: "2025",
    title: "Rwanda's first accredited private coding academy",
    body: "NGA became the first school in the country officially accredited to teach software programming and embedded systems as a trade.",
  },
  {
    year: "2026",
    title: "Launching the private coding program",
    body: "We launched Rwanda's first private-school coding program — specialised training for high-achieving secondary students.",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        overline="About New Generation Academy"
        title="Our story"
        description="A Christ-centred Cambridge school in Kigali, raising a new generation of thinkers, makers and leaders for Rwanda and the world."
        image="/images/assets/asset22.jpg"
        imageAlt="New Generation Academy students together on campus"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Narrative */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>Where it began</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground md:text-display-md">
                A school built to open doors that were closed to too many
              </h2>
              <div className="mt-6 flex flex-col gap-4 text-pretty text-lg text-muted-foreground">
                <p>
                  New Generation Academy was founded on a simple conviction:
                  that young Rwandans deserve a world-class education that joins
                  academic excellence with real technology — and does so without
                  ever losing sight of character and faith.
                </p>
                <p>
                  For years, specialised training in coding and embedded systems
                  was within reach of only a few. NGA set out to change that —
                  pairing the Cambridge curriculum with a serious innovation
                  programme, from the earliest years right through Secondary.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/assets/asset18.jpg"
                alt="An NGA student holding the Rwandan flag"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Proudly Rwandan"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Founder's message */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal className="order-last lg:order-first">
              <div className="relative mx-auto max-w-sm">
                <ImagePlate
                  src="/images/founder.webp"
                  alt="Jean-Claude Tuyisenge, Founder of New Generation Academy"
                  ratio="portrait"
                  className="rounded-2xl shadow-lg ring-1 ring-border"
                />
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-border bg-surface px-6 py-2.5 text-center shadow-md">
                  <p className="font-display text-sm font-bold text-foreground">
                    Jean-Claude Tuyisenge
                  </p>
                  <p className="text-xs text-muted-foreground">Founder</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>A word from our founder</Overline>
              <blockquote className="mt-6 text-balance font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl">
                &ldquo;Training like this was once within reach of only a few.
                We built New Generation Academy so that every gifted child — not
                just a lucky few — has the chance to learn, build and
                lead.&rdquo;
              </blockquote>
              <p className="mt-6 max-w-xl text-pretty text-muted-foreground">
                That belief still drives everything we do: high standards held
                in one hand, genuine care held in the other — preparing our
                students to serve their community and compete with the world.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Mission & Vision */}
      <Section tone="default">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 sm:p-10">
              <span className="grid size-12 place-items-center rounded-xl bg-navy-100 text-navy-800">
                <Target className="size-6" />
              </span>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Our mission
              </h3>
              <p className="text-pretty text-muted-foreground">
                To serve and impact the community by educating, nurturing and
                caring for every student — delivering a Christ-centred education
                grounded in ethical values and real-world technology.
              </p>
            </Reveal>
            <Reveal
              delay={0.08}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 sm:p-10"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-gold-100 text-gold-700">
                <Compass className="size-6" />
              </span>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Our vision
              </h3>
              <p className="text-pretty text-muted-foreground">
                A new generation of Rwandan thinkers, makers and leaders —
                equipped to transform their community and to compete,
                confidently, anywhere in the world.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            align="center"
            overline="What we stand for"
            title="The values beneath everything"
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((v) => (
              <RevealChild
                key={v.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-7"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
                  <v.icon className="size-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {v.title}
                </h3>
                <p className="text-sm text-pretty text-muted-foreground">
                  {v.body}
                </p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Milestones */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="Our journey so far"
            title="Milestones along the way"
            description="A young school already making national and global headlines."
          />
          <div className="mt-16 flex flex-col">
            {milestones.map((m, i) => (
              <Reveal
                key={`${m.year}-${m.title}`}
                delay={i * 0.05}
                className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-border py-8 last:border-b sm:grid-cols-[8rem_1fr] sm:gap-x-12"
              >
                <span className="font-display text-2xl font-bold text-accent-strong sm:text-3xl">
                  {m.year}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                    {m.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-pretty text-muted-foreground">
                    {m.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Gallery */}
      <Section tone="muted">
        <Container width="wide">
          <SectionHeader
            align="center"
            overline="Life at NGA"
            title="A community in motion"
          />
          <Reveal className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            <ImagePlate
              src="/images/assets/asset20.jpg"
              alt="Students at a robotics competition"
              ratio="auto"
              className="h-52 sm:h-64"
              label="Competitions"
            />
            <ImagePlate
              src="/images/assets/asset23.jpg"
              alt="A national leader visiting NGA students"
              ratio="auto"
              className="h-52 sm:h-64"
              label="Recognition"
            />
            <ImagePlate
              src="/images/assets/asset19.jpeg"
              alt="An NGA coding classroom"
              ratio="auto"
              className="h-52 sm:h-64"
              label="Coding class"
            />
            <ImagePlate
              src="/images/showcase/smart-city-model.jpg"
              alt="A student presenting at a showcase"
              ratio="auto"
              className="h-52 sm:h-64"
              label="Showcases"
            />
          </Reveal>
          <div className="mt-10 text-center">
            <Button asChild variant="outline" withArrow>
              <Link href="/about/leadership">Meet our leadership</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <CTASection
        title="Become part of the New Generation story"
        description="Visit our campus in Rugando, meet our team, and see what a Christ-centred, technology-driven education looks like up close."
      />
    </>
  );
}
