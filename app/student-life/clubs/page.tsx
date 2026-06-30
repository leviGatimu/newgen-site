import type { Metadata } from "next";
import Link from "next/link";
import {
  Bot,
  Code2,
  FlaskConical,
  Cpu,
  MessageSquare,
  Crown,
  BookOpen,
  Globe2,
  PenLine,
  Palette,
  Music,
  Drama,
  Camera,
  Sprout,
  Cross,
  HandHeart,
  Trophy,
  ArrowUpRight,
  Sparkles,
  CalendarClock,
  Users,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Clubs & Societies",
  description:
    "From robotics and coding to debate, drama, art and service — explore the wide range of co-curricular clubs and societies at New Generation Academy, a Christ-centred Cambridge school in Kigali, Rwanda.",
};

type Club = {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  blurb: string;
};

type Category = {
  overline: string;
  title: string;
  description: string;
  tone: "default" | "muted";
  clubs: Club[];
};

const categories: Category[] = [
  {
    overline: "STEM & Innovation",
    title: "Where curiosity becomes invention",
    description:
      "Our flagship clubs put tools in young hands — building robots, writing code and testing ideas that turn wonder into real, working things.",
    tone: "default",
    clubs: [
      {
        icon: Bot,
        name: "Robotics Club",
        blurb: "Design, build and program robots — from first gears to full competition.",
      },
      {
        icon: Code2,
        name: "Coding Club",
        blurb: "Learn to think in logic and bring apps, games and websites to life.",
      },
      {
        icon: FlaskConical,
        name: "Science Club",
        blurb: "Hands-on experiments that make the laws of creation tangible.",
      },
      {
        icon: Cpu,
        name: "AI & Maker Club",
        blurb: "Explore artificial intelligence and make, tinker and prototype boldly.",
      },
    ],
  },
  {
    overline: "Mind & Word",
    title: "Sharpening thought and voice",
    description:
      "Clubs that train clear thinking, careful reading and the confidence to speak well — and to listen even better.",
    tone: "muted",
    clubs: [
      {
        icon: MessageSquare,
        name: "Debate Club",
        blurb: "Build arguments with grace and reason, then test them aloud.",
      },
      {
        icon: Crown,
        name: "Chess Club",
        blurb: "Patience, strategy and foresight, one quiet move at a time.",
      },
      {
        icon: BookOpen,
        name: "Reading & Book Club",
        blurb: "Share great stories and grow a lifelong love of reading.",
      },
      {
        icon: Globe2,
        name: "Model UN",
        blurb: "Step into world affairs, diplomacy and the art of negotiation.",
      },
      {
        icon: PenLine,
        name: "Writers' Club",
        blurb: "Find your voice on the page — poetry, story and the written word.",
      },
    ],
  },
  {
    overline: "Arts & Culture",
    title: "Creativity given room to flourish",
    description:
      "From the studio to the stage, these clubs nurture imagination, craft and the courage to share a gift with others.",
    tone: "default",
    clubs: [
      {
        icon: Palette,
        name: "Art Club",
        blurb: "Drawing, painting and design that turn ideas into colour and form.",
      },
      {
        icon: Music,
        name: "Music Ensemble",
        blurb: "Voice and instrument together — for worship and for performance.",
      },
      {
        icon: Drama,
        name: "Drama Club",
        blurb: "Confidence and expression nurtured on and off the stage.",
      },
      {
        icon: Camera,
        name: "Photography Club",
        blurb: "Learn to see well, and to capture moments worth keeping.",
      },
    ],
  },
  {
    overline: "Service & Faith",
    title: "Faith that reaches outward",
    description:
      "Clubs where character is formed — caring for creation, growing together in faith and serving our neighbours in Kigali and beyond.",
    tone: "muted",
    clubs: [
      {
        icon: Sprout,
        name: "Environment & Eco Club",
        blurb: "Stewarding creation through green projects across our campus.",
      },
      {
        icon: Cross,
        name: "Christian Union & Fellowship",
        blurb: "Gather to pray, worship and grow together in faith.",
      },
      {
        icon: HandHeart,
        name: "Community Service Club",
        blurb: "Use our gifts to bless and serve those around us.",
      },
    ],
  },
];

export default function ClubsPage() {
  return (
    <>
      <PageHero
        overline="Student Life · Clubs & Societies"
        title="Find your people, follow your curiosity"
        description="Beyond the timetable, a wide range of clubs and societies invites every learner to explore, create and belong — from robotics and debate to art, music and service."
        image="/images/lab-main.jpg"
        imageAlt="New Generation Academy students working together in the lab"
        crumbs={[{ label: "Student Life", href: "/student-life" }]}
      />

      {/* Lead intro — text + image */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>Co-curricular life</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                A school is more than its lessons.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                At New Generation Academy, clubs and societies are where
                curiosity finds its feet. A pupil discovers a knack for code, the
                joy of a stage, the patience of a chessboard or the quiet
                purpose of serving others. Here interests become friendships,
                and friendships become the kind of community where every child
                is known.
              </p>
              <p className="mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
                Rooted in our values of faith, excellence, innovation and
                service, our co-curricular life stretches gifts and forms
                character — so that what is learned in the classroom is lived
                out in the world.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/assets/asset19.jpeg"
                alt="NGA pupils collaborating on a hands-on project"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Made by hand"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Clubs grouped by category */}
      {categories.map((category) => (
        <Section key={category.overline} tone={category.tone}>
          <Container>
            <SectionHeader
              overline={category.overline}
              title={category.title}
              description={category.description}
            />
            <Reveal
              stagger
              className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {category.clubs.map((club) => (
                <RevealChild key={club.name}>
                  <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-gold-500/60">
                    <span className="grid size-12 place-items-center rounded-xl bg-navy-100 text-navy-800 transition-colors group-hover:bg-gold-100 group-hover:text-gold-700">
                      <club.icon className="size-6" />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                      {club.name}
                    </h3>
                    <p className="mt-2 text-pretty text-muted-foreground">
                      {club.blurb}
                    </p>
                  </div>
                </RevealChild>
              ))}
            </Reveal>
          </Container>
        </Section>
      ))}

      {/* Sport & Recreation — link out to sports */}
      <Section tone="default">
        <Container>
          <Reveal className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="grid items-center gap-0 lg:grid-cols-2">
              <div className="p-8 sm:p-12">
                <span className="grid size-12 place-items-center rounded-xl bg-navy-100 text-navy-800">
                  <Trophy className="size-6" />
                </span>
                <Overline className="mt-6">Sport & Recreation</Overline>
                <h2 className="mt-4 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground">
                  Teamwork, discipline and joy in motion
                </h2>
                <p className="mt-5 max-w-lg text-pretty text-lg text-muted-foreground">
                  Our sports teams and recreation clubs are a story of their
                  own — building fitness, character and friendship through
                  training and friendly competition.
                </p>
                <div className="mt-8">
                  <Button asChild variant="primary" size="lg" withArrow>
                    <Link href="/student-life/sports">Explore sport at NGA</Link>
                  </Button>
                </div>
              </div>
              <ImagePlate
                src="/images/assets/asset12.jpg"
                alt="NGA students taking part in sport and recreation"
                ratio="landscape"
                className="h-full"
                label="On the field"
              />
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* How to join — muted band */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Getting involved"
            title="How to join a club"
            description="Belonging starts with a single step. Our clubs are open to every learner, and the line-up grows and changes with each term."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            <RevealChild className="flex flex-col gap-3 border-t border-border-strong pt-6">
              <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                <Sparkles className="size-5" />
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                Explore & try
              </h3>
              <p className="text-pretty text-muted-foreground">
                At the start of each term, learners are introduced to the clubs
                on offer and warmly encouraged to try something new.
              </p>
            </RevealChild>
            <RevealChild className="flex flex-col gap-3 border-t border-border-strong pt-6">
              <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                <Users className="size-5" />
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                Sign up & belong
              </h3>
              <p className="text-pretty text-muted-foreground">
                Speak with a class teacher or club lead to join. Most clubs meet
                weekly, with space for both newcomers and the deeply committed.
              </p>
            </RevealChild>
            <RevealChild className="flex flex-col gap-3 border-t border-border-strong pt-6">
              <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                <CalendarClock className="size-5" />
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                Clubs change termly
              </h3>
              <p className="text-pretty text-muted-foreground">
                Our offering evolves with pupils' interests and pupil-led ideas,
                so there is always something fresh to discover each season.
              </p>
            </RevealChild>
          </Reveal>

          <Reveal
            delay={0.08}
            className="mt-12 rounded-2xl border border-border bg-card p-6 text-pretty text-muted-foreground sm:p-8"
          >
            <p>
              Have an idea for a club we don&apos;t yet offer? Pupil-led
              initiatives are some of our most cherished. Families and learners
              are always welcome to{" "}
              <Link href="/contact" className="link-underline text-accent-strong">
                start a conversation
              </Link>{" "}
              with us.
            </p>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Come and find where your child belongs"
        description="Visit our campus in Rugando, Kigali and see how clubs and societies help every learner discover their gifts and their people."
      />
    </>
  );
}
