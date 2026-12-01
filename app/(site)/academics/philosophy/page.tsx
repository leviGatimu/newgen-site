import type { Metadata } from "next";
import Link from "next/link";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Learning Philosophy",
  description:
    "How New Generation Academy thinks about learning: high standards with genuine care, learning by making, faith and character, and an excellent education for every gifted child.",
};

const principles = [
  {
    title: "High standards, held with genuine care",
    body: "We expect a great deal of our students, and we make sure they are known, supported and encouraged while they rise to it. Rigour without care breaks young people; care without rigour lets them down. We refuse to choose.",
  },
  {
    title: "Learning by making",
    body: "Understanding deepens when students use what they know to build something real — a program, a circuit, a robot, an argument. Our classrooms and labs are designed for doing, not just listening.",
  },
  {
    title: "Faith and character at the centre",
    body: "As a Christ-centred school, we believe education is about who a young person becomes, not only what they know. Honesty, service and humility are taught as seriously as any subject.",
  },
  {
    title: "Every gifted child, not a lucky few",
    body: "Specialised, world-class learning should not depend on luck. We set out to open doors — especially in technology — that were once closed to too many young Rwandans.",
  },
  {
    title: "Proudly Rwandan, globally fluent",
    body: "Our students learn to an international standard while staying rooted in their community — ready to compete anywhere, and to serve at home.",
  },
];

export default function PhilosophyPage() {
  return (
    <>
      <PageHero
        overline="Academics"
        title="Our learning philosophy"
        description="What we believe about how young people learn best — and how those beliefs shape every classroom at NGA."
        image="/images/assets/asset7.jpeg"
        imageAlt="An NGA student speaking in front of a wall that reads: It's not about ideas, it's about making ideas happen"
        crumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Philosophy", href: "/academics/philosophy" },
        ]}
      />

      {/* Lead */}
      <Section tone="default" space="md">
        <Container width="narrow" className="text-center">
          <Reveal>
            <Overline className="justify-center">Written on our lab wall</Overline>
            <p className="mt-8 text-balance font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              &ldquo;It&rsquo;s not about ideas. It&rsquo;s about{" "}
              <span className="text-accent-strong">making ideas happen.</span>
              &rdquo;
            </p>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
              That line sums up how we teach: knowledge matters most when a
              student can use it.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Principles */}
      <Section tone="muted" space="md">
        <Container>
          <SectionHeader overline="Five principles" title="What we believe about learning" />
          <ol className="mt-14 flex flex-col">
            {principles.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={i * 0.04}
                className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-border-strong py-8 last:border-b sm:grid-cols-[6rem_1fr] sm:gap-x-12"
              >
                <span className="font-display text-3xl font-light text-accent-strong">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-pretty text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* In practice */}
      <Section tone="default" space="md">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <ImagePlate
                src="/images/showcase/student-demo.jpg"
                alt="An NGA student explaining her electronics project to a visitor"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Showing the work"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>In practice</Overline>
              <h2 className="mt-6 text-balance text-display-sm text-foreground">
                Students who can explain what they built
              </h2>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                One of the clearest signs of real understanding is being able to
                explain it to someone else. That is why NGA students regularly
                present their projects to teachers, classmates and visitors —
                answering questions about how it works and why they made the
                choices they did.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="primary" withArrow>
                  <Link href="/innovation/projects">See student projects</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/academics/cambridge">The Cambridge learner</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        title="See our philosophy in a real classroom"
        description="The best way to understand how we teach is to watch it happen. Book a visit and spend time with our students and teachers."
      />
    </>
  );
}
