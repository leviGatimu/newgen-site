import type { Metadata } from "next";
import Link from "next/link";
import { Camera, Cpu, GraduationCap, PartyPopper } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Life at New Generation Academy in pictures — campus and community, innovation and coding, everyday learning, and the celebrations along the way.",
};

type Photo = {
  src: string;
  alt: string;
  label: string;
  ratio?: "square" | "portrait" | "landscape" | "wide" | "tall" | "auto";
  className?: string;
};

const campus: Photo[] = [
  {
    src: "/images/assets/asset22.jpg",
    alt: "NGA students together on campus",
    label: "Campus life",
    ratio: "auto",
    className: "h-52 sm:h-72",
  },
  {
    src: "/images/nga/photo-1.jpg",
    alt: "Students walking through the NGA campus",
    label: "Together",
    ratio: "auto",
    className: "h-52 sm:h-72",
  },
  {
    src: "/images/assets/asset1.jpg",
    alt: "A group of NGA students outdoors",
    label: "Community",
    ratio: "auto",
    className: "h-52 sm:h-72",
  },
  {
    src: "/images/assets/asset2.jpg",
    alt: "NGA students sharing a moment on campus",
    label: "Friendship",
    ratio: "auto",
    className: "h-52 sm:h-72",
  },
  {
    src: "/images/nga/secondary.jpg",
    alt: "The NGA campus during the school day",
    label: "Our campus",
    ratio: "auto",
    className: "h-52 sm:h-72",
  },
  {
    src: "/images/assets/asset3.jpg",
    alt: "Students gathered together at NGA",
    label: "Belonging",
    ratio: "auto",
    className: "h-52 sm:h-72",
  },
];

const innovation: Photo[] = [
  {
    src: "/images/lab-main.jpg",
    alt: "Students working in the NGA innovation lab",
    label: "The maker lab",
    ratio: "wide",
  },
  {
    src: "/images/assets/asset19.jpeg",
    alt: "An NGA coding class in session",
    label: "Coding class",
    ratio: "portrait",
  },
  {
    src: "/images/nga/feature-1.jpg",
    alt: "A robotics session at NGA",
    label: "Robotics",
    ratio: "landscape",
  },
  {
    src: "/images/lab-small.jpg",
    alt: "Hands-on work with embedded systems",
    label: "Hands-on",
    ratio: "square",
  },
  {
    src: "/images/nga/feature-2.png",
    alt: "Students building a technology project",
    label: "Building",
    ratio: "square",
  },
  {
    src: "/images/assets/asset20.jpg",
    alt: "Students at a robotics challenge",
    label: "Challenges",
    ratio: "landscape",
  },
  {
    src: "/images/nga/feature-3.png",
    alt: "An NGA student presenting a coding project",
    label: "Showcase",
    ratio: "portrait",
  },
];

const learning: Photo[] = [
  {
    src: "/images/assets/asset5.jpg",
    alt: "A lesson underway in an NGA classroom",
    label: "In class",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset6.jpg",
    alt: "Students focused on their work",
    label: "Focus",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset7.jpeg",
    alt: "A teacher guiding NGA students",
    label: "Guidance",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset8.jpeg",
    alt: "Students collaborating on a task",
    label: "Together",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset9.jpg",
    alt: "A reading and study session at NGA",
    label: "Study",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset10.jpeg",
    alt: "Young learners at NGA",
    label: "Early years",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset11.jpg",
    alt: "Students working through a lesson",
    label: "Curiosity",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
  {
    src: "/images/assets/asset12.jpg",
    alt: "A classroom moment at NGA",
    label: "Learning",
    ratio: "auto",
    className: "h-52 sm:h-64",
  },
];

const celebrations: Photo[] = [
  {
    src: "/images/assets/asset23.jpg",
    alt: "A visitor meeting NGA students",
    label: "Visitors",
    ratio: "landscape",
  },
  {
    src: "/images/assets/asset13.jpg",
    alt: "An NGA celebration on campus",
    label: "Celebration",
    ratio: "portrait",
  },
  {
    src: "/images/auditorium.jpg",
    alt: "Students gathered in the NGA auditorium",
    label: "Assembly",
    ratio: "landscape",
  },
  {
    src: "/images/assets/asset15.jpg",
    alt: "Students at a school event",
    label: "Events",
    ratio: "square",
  },
  {
    src: "/images/assets/asset16.png",
    alt: "An award moment at NGA",
    label: "Recognition",
    ratio: "square",
  },
  {
    src: "/images/news-1.jpg",
    alt: "Students presenting at a showcase",
    label: "Showcases",
    ratio: "landscape",
  },
  {
    src: "/images/assets/asset21.jpg",
    alt: "A joyful moment with NGA students",
    label: "Joy",
    ratio: "portrait",
  },
  {
    src: "/images/news-3.png",
    alt: "An NGA milestone celebration",
    label: "Milestones",
    ratio: "landscape",
  },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        overline="Student Life · Gallery"
        title="Life at NGA, in pictures"
        description="A Christ-centred Cambridge school in Kigali — captured in the everyday moments that make it ours."
        image="/images/assets/asset4.jpg"
        imageAlt="NGA students on campus"
        crumbs={[{ label: "Student Life", href: "/student-life" }]}
      />

      {/* Intro */}
      <Section tone="default">
        <Container>
          <Reveal>
            <Overline>A glimpse of every day</Overline>
            <p className="mt-6 max-w-2xl text-balance font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl">
              Classrooms, labs, friendships and celebrations — a community
              learning, building and growing together.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Campus & Community */}
      <Section tone="muted">
        <Container width="wide">
          <SectionHeader
            overline="Campus & Community"
            title="Where it all happens"
            description="Our campus in Kigali — and the people who make it a home."
          />
          <Reveal
            stagger
            className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3"
          >
            {campus.map((p) => (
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

      {/* Innovation & Coding */}
      <Section tone="default">
        <Container width="wide">
          <SectionHeader
            overline="Innovation & Coding"
            title="Makers in the making"
            description="Robotics, coding and embedded systems — woven through everyday learning."
            aside={
              <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-gold-400">
                <Cpu className="size-6" aria-hidden />
              </span>
            }
          />
          <Reveal
            stagger
            className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
          >
            {innovation.map((p) => (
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

      {/* Learning */}
      <Section tone="muted">
        <Container width="wide">
          <SectionHeader
            overline="Learning"
            title="The work of every day"
            description="A Cambridge curriculum, taught with care from the earliest years."
            aside={
              <span className="grid size-12 place-items-center rounded-xl bg-navy-100 text-navy-800">
                <GraduationCap className="size-6" aria-hidden />
              </span>
            }
          />
          <Reveal
            stagger
            className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
          >
            {learning.map((p) => (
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

      {/* Celebrations & Events */}
      <Section tone="default">
        <Container width="wide">
          <SectionHeader
            overline="Celebrations & Events"
            title="Moments worth keeping"
            description="The gatherings, visits and milestones we mark together."
            aside={
              <span className="grid size-12 place-items-center rounded-xl bg-gold-100 text-gold-700">
                <PartyPopper className="size-6" aria-hidden />
              </span>
            }
          />
          <Reveal
            stagger
            className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
          >
            {celebrations.map((p) => (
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
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2 text-center">
            <Camera className="size-4 text-accent-strong" aria-hidden />
            <p className="text-sm text-muted-foreground">
              More from our community, all year round.
            </p>
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline" withArrow>
              <Link href="/student-life">Explore student life</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <CTASection
        title="See it for yourself"
        description="Pictures only tell part of the story. Visit our campus in Kigali and experience a Christ-centred, technology-driven education up close."
      />
    </>
  );
}
