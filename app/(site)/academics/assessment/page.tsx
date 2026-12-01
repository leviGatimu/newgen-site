import type { Metadata } from "next";
import Link from "next/link";
import { Award, Gauge, MessageCircle, Presentation } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Assessment",
  description:
    "How New Generation Academy assesses learning: everyday classroom feedback, Cambridge stage benchmarks, IGCSE examinations and project presentations — and how families stay informed.",
};

const layers = [
  {
    icon: MessageCircle,
    label: "Every day",
    title: "Classroom feedback",
    body: "Questions, quick checks, marked work and conversation. Teachers use what they learn to adjust the next lesson — so gaps are caught early, not at the end of term.",
  },
  {
    icon: Gauge,
    label: "Through each stage",
    title: "Cambridge benchmarks",
    body: "Cambridge provides Progression Tests during Primary and Lower Secondary, and a Checkpoint at the end of each of those stages — an external measure of where students stand against international expectations.",
  },
  {
    icon: Award,
    label: "Upper Secondary",
    title: "IGCSE examinations",
    body: "Cambridge IGCSE subjects are assessed through externally set examinations, with some including coursework or practical components. These lead to internationally recognised qualifications.",
  },
  {
    icon: Presentation,
    label: "All year",
    title: "Projects and presentations",
    body: "In the Innovation Hub and beyond, students show what they can do by building it and explaining it — evidence of skill that a written test alone cannot capture.",
  },
];

const principles = [
  {
    title: "Assessment serves learning",
    body: "We assess to find out what a student needs next, not just to record a score.",
  },
  {
    title: "Feedback students can act on",
    body: "Good feedback is specific: what went well, and the one thing to do better next time.",
  },
  {
    title: "Families in the loop",
    body: "Parents are kept informed of progress and are always welcome to talk with their child's teachers.",
  },
];

export default function AssessmentPage() {
  return (
    <>
      <PageHero
        overline="Academics"
        title="How we assess learning"
        description="Assessment at NGA is about knowing each student well — what they have mastered, where they need support, and what comes next."
        image="/images/nga/feature-3.png"
        imageAlt="NGA students working at their desks while teachers and visitors look on"
        crumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Assessment", href: "/academics/assessment" },
        ]}
      />

      <Section tone="default" space="md">
        <Container>
          <SectionHeader
            overline="Four layers"
            title="A complete picture of every learner"
            description="No single test tells the whole story. We combine everyday evidence, external benchmarks and real work."
          />
          <Reveal stagger className="mt-14 grid gap-5 md:grid-cols-2">
            {layers.map((l) => (
              <RevealChild
                key={l.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-gold-400">
                    <l.icon className="size-5" aria-hidden />
                  </span>
                  <span className="overline text-muted-foreground">{l.label}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                  {l.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{l.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section tone="muted" space="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <Overline>Our approach</Overline>
              <h2 className="mt-6 text-balance text-display-sm text-foreground md:text-display-md">
                Assessment that helps, not just measures
              </h2>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                For questions about a particular year group — which Cambridge
                assessments apply, or how reports are shared — our team is happy
                to explain.
              </p>
              <Button asChild variant="primary" withArrow className="mt-8">
                <Link href="/contact">Ask our team</Link>
              </Button>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col gap-4">
              {principles.map((p) => (
                <div key={p.title} className="rounded-2xl border border-border bg-card p-7">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-pretty text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        title="Questions about your child's progress?"
        description="Whether you are a current family or considering NGA, we're glad to explain how we track and support learning."
      />
    </>
  );
}
