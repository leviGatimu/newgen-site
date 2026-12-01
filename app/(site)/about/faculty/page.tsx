import type { Metadata } from "next";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { PersonCard } from "@/components/brand/person-card";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { getFaculty } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Faculty",
  description:
    "Meet the specialist teachers of New Generation Academy — educators who know every student by name, across every department.",
};

export default async function FacultyPage() {
  const departments = await getFaculty();
  return (
    <>
      <PageHero
        overline="About New Generation Academy"
        title="Our faculty"
        description="Specialist teachers who know every student by name — and bring the curriculum to life every day."
        image="/images/assets/asset19.jpeg"
        imageAlt="An NGA teacher leading a class"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Intro */}
      <Section tone="default" space="md">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>The people who teach</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground">
                Great teaching is the heart of NGA — specialists who hold{" "}
                <span className="text-primary">high standards</span> and{" "}
                <span className="text-accent-strong">genuine care</span> in the
                same hand.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Departments */}
      <Section tone="muted">
        <Container width="wide">
          {departments.map((dept, i) => (
            <div
              key={dept.name}
              className={i > 0 ? "mt-20 border-t border-border pt-16" : ""}
            >
              <Reveal className="flex items-end justify-between gap-6">
                <h2 className="font-display text-display-sm font-bold tracking-tight text-foreground">
                  {dept.name}
                </h2>
                <span className="overline shrink-0 text-muted-foreground">
                  {dept.people.length} educators
                </span>
              </Reveal>
              <Reveal
                stagger
                className="mt-10 grid grid-cols-2 gap-6 sm:gap-7 lg:grid-cols-4"
              >
                {dept.people.map((person) => (
                  <RevealChild key={person.name}>
                    <PersonCard person={person} />
                  </RevealChild>
                ))}
              </Reveal>
            </div>
          ))}
        </Container>
      </Section>

      <CTASection
        title="Teach at New Generation Academy"
        description="We're always looking for outstanding educators who share our mission. Explore opportunities to join the team."
        primary={{ label: "View careers", href: "/about/careers" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
