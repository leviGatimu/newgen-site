import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Code2,
  Cpu,
  Dumbbell,
  FlaskConical,
  Library,
  MapPin,
  Sparkles,
  Theater,
  Wrench,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getSettings } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Our Campus",
  description:
    "Explore New Generation Academy's purpose-built campus in Rugando, Kigali — innovation and robotics hubs, coding and science labs, a maker studio, library, auditorium and play spaces.",
};

const featured = [
  {
    icon: Cpu,
    kicker: "Innovation & Robotics Hub",
    title: "A maker laboratory where robotics and AI come to life",
    body: "The beating heart of campus — and Africa's first International Olympiad in AI hub. Students design, build and program robots, train AI models and prototype the ideas that win on the national and world stage.",
    image: "/images/showcase/robotics-lab-tour.jpg",
    alt: "Guests touring the NGA robotics lab during a student demonstration",
    label: "Robotics & AI",
  },
  {
    icon: Code2,
    kicker: "Computer & Coding Labs",
    title: "Rwanda's first private coding academy, by the keyboard",
    body: "Bright, fully-equipped computer labs where coding runs from the early years through Secondary. Home to our software programming and embedded-systems program — the first of its kind accredited in the country.",
    image: "/images/lab-main.jpg",
    alt: "An NGA computer and coding lab full of workstations",
    label: "Coding labs",
  },
  {
    icon: Wrench,
    kicker: "Maker Studio",
    title: "3D printing, electronics and hands-on invention",
    body: "A workshop for turning ideas into objects — 3D printers, soldering stations and electronics benches where curiosity becomes a working prototype.",
    image: "/images/showcase/3d-printing-team.jpg",
    alt: "NGA students using a 3D printer in the maker studio",
    label: "Maker studio",
  },
];

const facilities = [
  {
    icon: FlaskConical,
    title: "Science Laboratories",
    body: "Dedicated lab space for hands-on enquiry across biology, chemistry and physics.",
    image: "/images/lab-small.jpg",
    alt: "An NGA science laboratory",
    label: "Science",
  },
  {
    icon: Library,
    title: "Library & Resource Centre",
    body: "A calm reading and research space that nurtures a lifelong love of books.",
    label: "Library",
    seed: 2,
  },
  {
    icon: Theater,
    title: "Performing Arts & Auditorium",
    body: "A large assembly hall for performance, worship, showcases and whole-school gatherings.",
    label: "Auditorium",
    seed: 1,
  },
  {
    icon: BookOpen,
    title: "Classrooms",
    body: "Warm, light-filled rooms designed around how children actually learn together.",
    image: "/images/assets/asset19.jpeg",
    alt: "An NGA classroom with an encouraging learning mural",
    label: "Classrooms",
  },
  {
    icon: Dumbbell,
    title: "Sports Facilities",
    body: "Room to run, play and compete — building teamwork, discipline and health.",
    label: "Sport",
    seed: 4,
  },
  {
    icon: Sparkles,
    title: "Early Years Play Spaces",
    body: "Safe, joyful outdoor spaces where our youngest learners explore and grow.",
    image: "/images/nga/photo-1.jpg",
    alt: "Early-years children playing outdoors at NGA",
    label: "Early years",
  },
];

export default async function CampusPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHero
        overline="About New Generation Academy"
        title="Our campus"
        description="Purpose-built spaces in Rugando, Kigali — designed for a Christ-centred Cambridge education where every child can think, build, perform and play."
        image="/images/auditorium.jpg"
        imageAlt="The New Generation Academy campus auditorium"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Intro statement */}
      <Section tone="default" space="md">
        <Container width="narrow">
          <Reveal className="text-center">
            <Overline className="justify-center">A place to belong</Overline>
            <p className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground md:text-display-md">
              Spaces built for how the new generation actually learns — heads-down
              focus, hands-on building, and room to{" "}
              <span className="text-accent-strong">perform and play</span>.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Featured facilities — editorial alternating rows */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Where innovation lives"
            title="Facilities that put technology in students' hands"
            description="The flagship spaces that make NGA a hub for robotics, AI and coding — from the early years right through Secondary."
          />
          <div className="mt-16 flex flex-col gap-16 lg:gap-24">
            {featured.map((f, i) => (
              <div
                key={f.kicker}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal
                  className={i % 2 === 1 ? "lg:order-last" : undefined}
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-gold-400">
                    <f.icon className="size-6" />
                  </span>
                  <Overline className="mt-6">{f.kicker}</Overline>
                  <h3 className="mt-4 text-balance font-display text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
                    {f.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
                    {f.body}
                  </p>
                </Reveal>
                <Reveal delay={0.08} className="relative">
                  <ImagePlate
                    src={f.image}
                    alt={f.alt}
                    ratio="landscape"
                    className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                    label={f.label}
                  />
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* More facilities — image-led card grid */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="Across the campus"
            title="Room for every kind of learning"
            description="Beyond the labs, a full campus designed to educate the body, soul and spirit."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {facilities.map((f) => (
              <RevealChild
                key={f.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
              >
                <ImagePlate
                  src={f.image}
                  alt={f.alt}
                  ratio="auto"
                  rounded={false}
                  seed={f.seed}
                  label={f.label}
                  className="h-52"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="flex flex-1 flex-col gap-3 p-7">
                  <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                    <f.icon className="size-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {f.title}
                  </h3>
                  <p className="text-sm text-pretty text-muted-foreground">
                    {f.body}
                  </p>
                </div>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Gallery — asymmetric bento */}
      <Section tone="muted">
        <Container width="wide">
          <SectionHeader
            align="center"
            overline="Around campus"
            title="A few moments from our spaces"
          />
          <Reveal className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-12">
            <ImagePlate
              src="/images/showcase/smart-city-lab.jpg"
              alt="Students presenting projects to visitors in the Innovation Hub"
              ratio="auto"
              className="col-span-2 h-64 sm:h-80 lg:col-span-7 lg:h-[30rem]"
              label="In the workshop"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="col-span-2 grid gap-4 sm:gap-5 lg:col-span-5">
              <ImagePlate
                src="/images/showcase/3d-printing-talk.jpg"
                alt="A student speaking beside the 3D printers in the maker lab"
                ratio="auto"
                className="h-44 sm:h-52 lg:h-[14.25rem]"
                label="Team builds"
                sizes="(max-width: 1024px) 50vw, 42vw"
              />
              <ImagePlate
                src="/images/showcase/coding-lab-visit.jpg"
                alt="An NGA coding class at work"
                ratio="auto"
                className="h-44 sm:h-52 lg:h-[14.25rem]"
                label="Coding class"
                sizes="(max-width: 1024px) 50vw, 42vw"
              />
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Visit us band */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/2 size-[28rem] -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(212,175,55,0.45), transparent 65%)",
          }}
        />
        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Overline className="text-gold-400">Visit us</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-white md:text-display-md">
                Come and see the campus for yourself
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-white/70">
                The best way to understand New Generation Academy is to walk the
                halls, meet our team and watch our students at work. We would
                love to show you around.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-gold-400">
                    <MapPin className="size-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-white">
                      Find us in Rugando
                    </p>
                    <p className="mt-1 text-white/70">
                      {settings.address}
                    </p>
                  </div>
                </div>
                <div className="mt-8">
                  <Button asChild variant="accent" size="lg" withArrow>
                    <Link href="/admissions/visit">Book a campus visit</Link>
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        title="See where the new generation learns"
        description="Visit our campus in Rugando, meet our team, and experience a Christ-centred, technology-driven education first-hand."
        secondary={{ label: "Book a campus visit", href: "/admissions/visit" }}
      />
    </>
  );
}
