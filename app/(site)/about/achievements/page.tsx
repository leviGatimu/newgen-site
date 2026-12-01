import type { Metadata } from "next";
import Link from "next/link";
import { Award, Medal, Newspaper } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { SectionHeader } from "@/components/brand/section-header";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { NewsCard } from "@/components/brand/news-card";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { highlights, pressItems } from "@/content/achievements";

export const metadata: Metadata = {
  title: "Our Achievements",
  description:
    "Recognition & milestones for New Generation Academy — Africa's first IOAI hub, Rwanda's first accredited private coding academy, and an ambassador for Robotics 4 Youth.",
};

export default function AchievementsPage() {
  return (
    <>
      <PageHero
        overline="About New Generation Academy"
        title="Our achievements"
        description="A young Kigali school already making national and global headlines — recognised, accredited and competing on the world stage."
        image="/images/assets/asset20.jpg"
        imageAlt="NGA students at a robotics competition arena"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Intro statement */}
      <Section tone="default" space="md">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>Recognition &amp; milestones</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground">
                In just a few years, NGA has earned firsts that put Rwanda on the{" "}
                <span className="text-primary">global map of AI and robotics education.</span>
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Highlights */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="What we're proud of"
            title="The milestones that define us"
            description="Real recognition, real accreditation, real competition — each a first for Rwanda."
          />
          <Reveal stagger className="mt-16 flex flex-col">
            {highlights.map((h) => (
              <RevealChild
                key={h.title}
                className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-border py-8 last:border-b sm:grid-cols-[auto_10rem_1fr] sm:gap-x-10"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-gold-400">
                  <h.icon className="size-6" aria-hidden />
                </span>
                <span className="hidden self-center font-mono text-sm font-medium uppercase tracking-wider text-accent-strong sm:block">
                  {h.tag}
                </span>
                <div>
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent-strong sm:hidden">
                    {h.tag}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-foreground sm:mt-0 sm:text-2xl">
                    {h.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-pretty text-muted-foreground">
                    {h.description}
                  </p>
                </div>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Recognition feature */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/assets/asset23.jpg"
                alt="A national leader visiting NGA students"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="National recognition"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>Seen and supported</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground md:text-display-md">
                Recognised by leaders, partners and the press
              </h2>
              <div className="mt-6 flex flex-col gap-4 text-pretty text-lg text-muted-foreground">
                <p>
                  From hosting an international AI delegation alongside UNESCO and
                  Rwanda&rsquo;s Ministry of ICT &amp; Innovation, to partnering
                  with GIZ on the national Robotics 4 Youth programme, NGA&rsquo;s
                  work has drawn attention well beyond the school gates.
                </p>
                <p>
                  That recognition is a responsibility we take seriously — it
                  fuels how we teach, build and compete, every single term.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="primary" withArrow>
                  <Link href="/about/history">Our history</Link>
                </Button>
                <Button asChild variant="outline" withArrow>
                  <Link href="/about/story">Our story</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* In the press */}
      <Section tone="muted">
        <Container width="wide">
          <SectionHeader
            overline="In the press"
            title="What's being written about us"
            description="Coverage from leading Rwandan and pan-African newsrooms."
            aside={
              <span className="hidden items-center gap-2 text-sm text-muted-foreground md:inline-flex">
                <Newspaper className="size-4 text-accent-strong" aria-hidden />
                External coverage
              </span>
            }
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {pressItems.map((item, i) => (
              <RevealChild key={item.href}>
                <NewsCard item={item} seed={i} />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Gallery */}
      <Section tone="deep" className="grain">
        <Container width="wide">
          <SectionHeader
            align="center"
            overline="On the ground"
            title={<span className="text-white">Competition &amp; recognition</span>}
            description={
              <span className="text-white/70">
                Moments from the arenas, labs and visits that tell our story.
              </span>
            }
          />
          <Reveal
            stagger
            className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
          >
            <RevealChild>
              <ImagePlate
                src="/images/blog/blog4.jpg"
                alt="NGA students in lab coats at a robotics competition"
                ratio="auto"
                className="h-52 sm:h-72"
                label="Competing"
              />
            </RevealChild>
            <RevealChild>
              <ImagePlate
                src="/images/assets/asset21.jpg"
                alt="Students in lab coats at a robotics arena"
                ratio="auto"
                className="h-52 sm:h-72"
                label="Robotics arena"
              />
            </RevealChild>
            <RevealChild>
              <ImagePlate
                src="/images/nga/event-ai.png"
                alt="UNESCO and Ministry AI delegation visiting NGA"
                ratio="auto"
                className="h-52 sm:h-72"
                label="AI delegation"
              />
            </RevealChild>
            <RevealChild>
              <ImagePlate
                src="/images/blog/blog1.png"
                alt="An NGA student demonstrating a humanoid robot to visitors"
                ratio="auto"
                className="h-52 sm:h-72"
                label="Showcasing"
              />
            </RevealChild>
          </Reveal>

          <Reveal
            delay={0.1}
            className="mt-12 grid gap-6 border-t border-white/10 pt-12 sm:grid-cols-2"
          >
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-gold-400">
                <Award className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Firsts for Rwanda
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Africa&rsquo;s first IOAI hub and the country&rsquo;s first
                  accredited private coding academy.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-gold-400">
                <Medal className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Competing globally
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Our students take Rwandan talent to national and international
                  robotics and AI stages.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Help write the next achievement"
        description="The milestones so far are only the beginning — and there's a place for your child in what comes next."
      />
    </>
  );
}
