import type { Metadata } from "next";
import { Cpu, HeartHandshake, Code2 } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description:
    "New Generation Academy's mission and vision — a Christ-centred, STEM-driven Cambridge education that nurtures every child to learn, build and serve.",
};

const pillars = [
  {
    icon: HeartHandshake,
    title: "Holistic education",
    body: "A commitment to educating the body, soul and spirit — integrating Christ-centred values with a tech-driven mindset.",
  },
  {
    icon: Cpu,
    title: "21st-century STEM skills",
    body: "Accredited academics, augmented by advanced robotics, ICT and software programming.",
  },
  {
    icon: Code2,
    title: "Digital excellence",
    body: "Home to Rwanda's first private coding program in software programming and embedded systems — helping bridge Africa's digital skills gap.",
  },
];

export default function MissionPage() {
  return (
    <>
      <PageHero
        overline="About New Generation Academy"
        title="Mission & vision"
        description="Why we exist, where we're going, and the principles that guide every decision we make."
        image="/images/asset11.jpg"
        imageAlt="NGA students presenting AI projects to a delegation"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Mission */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>Our mission</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                To serve and positively impact the community by{" "}
                <span className="text-primary">
                  educating, nurturing and caring
                </span>{" "}
                for the children entrusted to us.
              </h2>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                Every decision at New Generation Academy — from the curriculum
                we teach to the technology we build with — flows from this
                single commitment to the children in our care.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/news-3.png"
                alt="An NGA student presenting to visitors"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Our students"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Vision */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative order-last">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/blog/blog3.jpg"
                alt="An NGA student with a drone project"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="The future"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>Our vision</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                To form learners with{" "}
                <span className="text-primary">Christ-centred knowledge</span>,
                ethical values and an{" "}
                <span className="text-accent-strong">
                  environmentally conscious mindset
                </span>{" "}
                — outstanding leaders for the changes the world needs.
              </h2>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                We are raising young people ready to lead on the world stage:
                grounded in faith and character, fluent in technology, and
                committed to the world around them.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Pillars */}
      <Section tone="default">
        <Container>
          <SectionHeader
            align="center"
            overline="Key pillars & values"
            title="What holds everything up"
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {pillars.map((p) => (
              <RevealChild
                key={p.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
                  <p.icon className="size-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {p.title}
                </h3>
                <p className="text-sm text-pretty text-muted-foreground">
                  {p.body}
                </p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Tagline band */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-1/2 size-[30rem] -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.5), transparent 65%)",
          }}
        />
        <Container className="relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Overline className="justify-center text-gold-400">
              Our promise
            </Overline>
            <p className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-white md:text-display-md">
              Transformative education, endless opportunities.
            </p>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="See our mission in action"
        description="Visit our campus in Rugando, meet our team, and experience a Christ-centred, technology-driven education first-hand."
      />
    </>
  );
}
