import type { Metadata } from "next";
import Link from "next/link";
import { Bot, Code2, Cpu, Hammer, Sparkles, Trophy } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Innovation Gallery",
  description:
    "The Innovation Hub at New Generation Academy in pictures — robotics and the maker lab, coding and AI, events and recognition, building and showcasing.",
};

type Photo = {
  src: string;
  alt: string;
  label: string;
  ratio?: "square" | "portrait" | "landscape" | "wide" | "tall" | "auto";
  className?: string;
};

const robotics: Photo[] = [
  {
    src: "/images/lab-main.jpg",
    alt: "Students working in the maker lab",
    label: "The maker lab",
    ratio: "wide",
  },
  {
    src: "/images/nga/feature-1.jpg",
    alt: "A robotics session at NGA",
    label: "Robotics",
    ratio: "portrait",
  },
  {
    src: "/images/lab-small.jpg",
    alt: "Hands-on work with embedded systems",
    label: "Hands-on",
    ratio: "square",
  },
  {
    src: "/images/nga/event-robotics.png",
    alt: "Students at a robotics activity",
    label: "Robotics in action",
    ratio: "square",
  },
  {
    src: "/images/assets/asset20.jpg",
    alt: "Students at a robotics challenge",
    label: "Challenges",
    ratio: "landscape",
  },
  {
    src: "/images/nga/feature-2.png",
    alt: "Building a technology project in the lab",
    label: "Building",
    ratio: "square",
  },
  {
    src: "/images/showcase/robot-rover.jpg",
    alt: "A student-built robot rover on the lab floor",
    label: "Rover build",
    ratio: "square",
  },
];

const coding: Photo[] = [
  {
    src: "/images/assets/asset19.jpeg",
    alt: "A coding class in session",
    label: "Coding class",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/nga/event-ai.png",
    alt: "Students at an AI event",
    label: "AI in focus",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/nga/feature-3.png",
    alt: "A student presenting a coding project",
    label: "Showcase",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/showcase/coding-lab-visit.jpg",
    alt: "A student explaining his code to visiting guests",
    label: "Focus",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/showcase/computer-lab-visit.jpg",
    alt: "A young learner at a computer while guests look on",
    label: "Programming",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset11.jpg",
    alt: "Students collaborating on code",
    label: "Pair work",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/showcase/student-demo.jpg",
    alt: "A student demonstrating an electronics project to a visitor",
    label: "Demonstration",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/showcase/drone-flight.jpg",
    alt: "A drone hovering in the lab during a demonstration",
    label: "Drones",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
];

const events: Photo[] = [
  {
    src: "/images/nga/event-inauguration.png",
    alt: "An inauguration event at NGA",
    label: "Inauguration",
    ratio: "landscape",
  },
  {
    src: "/images/assets/asset23.jpg",
    alt: "A visitor meeting NGA students",
    label: "Visitors",
    ratio: "portrait",
  },
  {
    src: "/images/auditorium.jpg",
    alt: "Students gathered in the auditorium",
    label: "Gatherings",
    ratio: "landscape",
  },
  {
    src: "/images/showcase/engraved-portrait.jpg",
    alt: "A student presenting a laser-engraved portrait made in the lab",
    label: "Laser engraving",
    ratio: "square",
  },
  {
    src: "/images/news-1.jpg",
    alt: "Students presenting at a showcase",
    label: "Showcases",
    ratio: "landscape",
  },
  {
    src: "/images/news-3.png",
    alt: "A milestone celebration at NGA",
    label: "Milestones",
    ratio: "square",
  },
  {
    src: "/images/showcase/robotics-lab-tour.jpg",
    alt: "Visitors touring the robotics lab",
    label: "Lab tour",
    ratio: "portrait",
  },
  {
    src: "/images/showcase/drone-team.jpg",
    alt: "Students presenting their drone project",
    label: "Taking part",
    ratio: "landscape",
  },
];

const building: Photo[] = [
  {
    src: "/images/nga/photo-1.jpg",
    alt: "Students building together at NGA",
    label: "Making",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/showcase/smart-city-model.jpg",
    alt: "A student presenting a smart-city model",
    label: "Teamwork",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/showcase/3d-printing-talk.jpg",
    alt: "A student presenting beside the 3D printers",
    label: "3D printing",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset7.jpeg",
    alt: "A student demonstrating a project",
    label: "Demos",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset8.jpeg",
    alt: "Students presenting their work",
    label: "Presenting",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset10.jpeg",
    alt: "Young makers sharing what they built",
    label: "Showing",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset21.jpg",
    alt: "A proud moment after a build",
    label: "Pride",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/nga/secondary.jpg",
    alt: "Secondary students at work in the hub",
    label: "Secondary",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
];

export default function InnovationGalleryPage() {
  return (
    <>
      <PageHero
        overline="Innovation · Gallery"
        title="The Innovation Hub in pictures"
        description="Robotics, coding and AI at a Christ-centred Cambridge school in Kigali — captured in the everyday work of building, making and showing."
        image="/images/lab-main.jpg"
        imageAlt="Students working in the NGA innovation lab"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />

      {/* Intro */}
      <Section tone="default">
        <Container>
          <Reveal>
            <Overline>A look inside the hub</Overline>
            <p className="mt-6 max-w-2xl text-balance font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl">
              Where curiosity meets hardware and code — a community learning to
              build, and building to learn.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Robotics & Maker Lab */}
      <Section tone="muted">
        <Container width="wide">
          <SectionHeader
            overline="Robotics & Maker Lab"
            title="Hands on the hardware"
            description="The robotic maker laboratory — kits, builds and the hum of work in progress."
            aside={
              <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-gold-400">
                <Bot className="size-6" aria-hidden />
              </span>
            }
          />
          <Reveal
            stagger
            className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
          >
            {robotics.map((p) => (
              <RevealChild key={p.src}>
                <ImagePlate
                  src={p.src}
                  alt={p.alt}
                  label={p.label}
                  ratio={p.ratio}
                  className={p.className}
                />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Coding & AI */}
      <Section tone="default">
        <Container width="wide">
          <SectionHeader
            overline="Coding & AI"
            title="Thinking in code"
            description="Software, embedded systems and artificial intelligence — woven through everyday learning."
            aside={
              <span className="grid size-12 place-items-center rounded-xl bg-navy-100 text-navy-800">
                <Code2 className="size-6" aria-hidden />
              </span>
            }
          />
          <Reveal
            stagger
            className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
          >
            {coding.map((p) => (
              <RevealChild key={p.src}>
                <ImagePlate
                  src={p.src}
                  alt={p.alt}
                  label={p.label}
                  ratio={p.ratio}
                  className={p.className}
                />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Events & Recognition */}
      <Section tone="muted">
        <Container width="wide">
          <SectionHeader
            overline="Events & Recognition"
            title="Moments worth keeping"
            description="The gatherings, visits and milestones we mark along the way."
            aside={
              <span className="grid size-12 place-items-center rounded-xl bg-gold-100 text-gold-700">
                <Trophy className="size-6" aria-hidden />
              </span>
            }
          />
          <Reveal
            stagger
            className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
          >
            {events.map((p) => (
              <RevealChild key={p.src}>
                <ImagePlate
                  src={p.src}
                  alt={p.alt}
                  label={p.label}
                  ratio={p.ratio}
                />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Building & Showcasing */}
      <Section tone="default">
        <Container width="wide">
          <SectionHeader
            overline="Building & Showcasing"
            title="From idea to demo"
            description="Prototyping, presenting and the pride of showing what you made."
            aside={
              <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-gold-400">
                <Hammer className="size-6" aria-hidden />
              </span>
            }
          />
          <Reveal
            stagger
            className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
          >
            {building.map((p) => (
              <RevealChild key={p.src}>
                <ImagePlate
                  src={p.src}
                  alt={p.alt}
                  label={p.label}
                  ratio={p.ratio}
                  className={p.className}
                />
              </RevealChild>
            ))}
          </Reveal>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2 text-center">
            <Sparkles className="size-4 text-accent-strong" aria-hidden />
            <p className="text-sm text-muted-foreground">
              More from the Innovation Hub, all year round.
            </p>
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline" withArrow>
              <Link href="/innovation">Explore the Innovation Hub</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <CTASection
        title="See the hub for yourself"
        description="Pictures only tell part of the story. Visit our campus in Kigali and experience a Christ-centred, technology-driven education up close."
      />
    </>
  );
}
