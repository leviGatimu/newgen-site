import type { Metadata } from "next";
import Link from "next/link";
import {
  Atom,
  Cpu,
  Languages,
  Palette,
  Sigma,
  Sprout,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Departments",
  description:
    "The academic departments at New Generation Academy — Early Years & Primary, English & Languages, Mathematics, Sciences, Innovation, ICT & Computing, and Creative Arts & Physical Education.",
};

/* Department names match /about/faculty (content/faculty.ts). */
const departments = [
  {
    icon: Sprout,
    name: "Early Years & Primary",
    body: "Class teachers who guide our youngest learners through their first years of school — building literacy, numeracy, curiosity and confidence, one child at a time.",
    image: "/images/nga/photo-1.jpg",
  },
  {
    icon: Languages,
    name: "English & Languages",
    body: "Reading, writing, speaking and listening across the curriculum. Language is how students learn every other subject, so we treat it as the foundation of the school.",
    image: "/images/assets/asset10.jpeg",
  },
  {
    icon: Sigma,
    name: "Mathematics",
    body: "From number sense to algebra and beyond — mathematics taught for understanding and reasoning, not just procedure, with clear progression through the Cambridge stages.",
    image: "/images/assets/asset19.jpeg",
  },
  {
    icon: Atom,
    name: "Sciences",
    body: "Biology, chemistry and physics taught through investigation — asking questions, designing experiments and explaining evidence.",
    image: "/images/blog/blog4.jpg",
  },
  {
    icon: Cpu,
    name: "Innovation, ICT & Computing",
    body: "Coding, robotics, AI, electronics and 3D printing — the department behind the Innovation Hub and the bridge into the NGA Coding Academy.",
    image: "/images/showcase/robotics-lab-tour.jpg",
  },
  {
    icon: Palette,
    name: "Creative Arts & Physical Education",
    body: "Art, music, drama and sport — where students build expression, teamwork and resilience, and where character is formed outside the exam hall.",
    image: "/images/auditorium.jpg",
  },
];

export default function DepartmentsPage() {
  return (
    <>
      <PageHero
        overline="Academics"
        title="Our departments"
        description="Specialist teams who plan the curriculum together, share what works and know every student by name."
        image="/images/blog/blog3.jpg"
        imageAlt="NGA students and visitors in a classroom with student-built projects"
        crumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Departments", href: "/academics/departments" },
        ]}
      />

      <Section tone="default" space="md">
        <Container width="wide">
          <SectionHeader
            overline="Six departments"
            title="The teams behind every lesson"
            description="Each department owns its subject across the Cambridge stages, so what a student learns this year connects to what comes next."
            aside={
              <Button asChild variant="outline" withArrow>
                <Link href="/about/faculty">Meet our faculty</Link>
              </Button>
            }
          />

          <Reveal stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((d) => (
              <RevealChild
                key={d.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
              >
                <ImagePlate
                  src={d.image}
                  alt=""
                  ratio="wide"
                  rounded={false}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="flex flex-1 flex-col gap-3 p-7">
                  <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
                    <d.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                    {d.name}
                  </h3>
                  <p className="text-pretty text-sm text-muted-foreground">{d.body}</p>
                </div>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section tone="muted" space="md">
        <Container width="narrow" className="text-center">
          <Reveal>
            <h2 className="text-balance text-display-sm text-foreground">
              Departments that work together
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
              The best learning happens between subjects: a science
              investigation written up in clear English, a maths concept put to
              work in a robot. Our departments plan with that in mind.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild variant="primary" withArrow>
                <Link href="/academics/philosophy">Our learning philosophy</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/about/careers">Teach at NGA</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Meet the people who teach here"
        description="Visit the campus to sit in on a lesson and talk with our teachers about how they work."
      />
    </>
  );
}
