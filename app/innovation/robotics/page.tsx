import type { Metadata } from "next";
import Link from "next/link";
import {
  Cpu,
  Bot,
  Code2,
  CircuitBoard,
  Target,
  Users,
  Trophy,
  Wrench,
  Sparkles,
  Cog,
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
  title: "Robotics | Innovation | New Generation Academy",
  description:
    "Build, program and compete. At New Generation Academy, robotics is woven through school life from the early years — anchored by a maker laboratory built with Rwanda's Ministry of ICT & Innovation and GIZ.",
};

const skills = [
  {
    icon: Wrench,
    title: "Mechanical build & design",
    blurb:
      "Children sketch, prototype and assemble — learning how gears, frames and joints turn an idea into a machine that moves with purpose.",
  },
  {
    icon: CircuitBoard,
    title: "Sensors & actuators",
    blurb:
      "From light and distance sensors to motors and servos, students wire the senses and muscles that let a robot read and respond to the world.",
  },
  {
    icon: Code2,
    title: "Programming robots",
    blurb:
      "Logic, loops and conditions become tangible as pupils write the instructions that bring their builds to life and debug them together.",
  },
  {
    icon: Target,
    title: "Autonomous navigation",
    blurb:
      "Line-following, obstacle avoidance and decision-making — students teach robots to sense, plan and act without a hand on the controls.",
  },
  {
    icon: Users,
    title: "Teamwork & iteration",
    blurb:
      "Real engineering is collaborative. Pupils test, fail well, refine and try again — practising patience, humility and shared ownership.",
  },
  {
    icon: Trophy,
    title: "Competition prep",
    blurb:
      "Teams rehearse under the clock, document their thinking and present their work with confidence ahead of showcases and contests.",
  },
];

export default function RoboticsPage() {
  return (
    <>
      <PageHero
        overline="Innovation · Robotics"
        title="Build, program, compete"
        description="Robotics at NGA is where curiosity becomes craft — children imagine a machine, build it with their hands, teach it to think, and learn to work as a team while they do."
        image="/images/nga/event-robotics.png"
        imageAlt="NGA students working together on a robotics build"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />

      {/* 2 — Lead intro */}
      <Section tone="default" space="lg">
        <Container width="narrow">
          <Reveal>
            <Overline className="mb-5">A maker laboratory</Overline>
            <h2 className="text-display-sm text-balance font-display text-foreground md:text-display-md">
              Where ideas are given hands, sensors and a mind of their own
            </h2>
            <div className="mt-6 space-y-5 text-lead text-pretty text-muted-foreground">
              <p>
                At New Generation Academy, robotics is not an after-thought
                bolted onto the timetable — it is woven through school life from
                the early years. Young children begin with simple builds and
                playful logic; as they grow, that curiosity matures into real
                engineering, programming and design.
              </p>
              <p>
                At the heart of it sits our robotic maker laboratory — a
                dedicated space, built and equipped through partnership, where
                pupils move from a blank table to a working machine. We believe
                this kind of making is deeply human: it asks children to be
                patient, to serve one another, to steward their gifts well, and
                to wonder at the order woven through creation.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3 — What students learn */}
      <Section tone="muted" space="lg">
        <Container>
          <SectionHeader
            overline="In the lab"
            title="What students learn"
            description="Every project pulls together a handful of disciplines at once — the same blend of skill, judgement and teamwork that real engineers rely on."
          />
          <Reveal
            stagger
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {skills.map((s) => {
              const Icon = s.icon;
              return (
                <RevealChild
                  key={s.title}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-colors hover:border-border-strong"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-pretty text-muted-foreground">
                    {s.blurb}
                  </p>
                </RevealChild>
              );
            })}
          </Reveal>
        </Container>
      </Section>

      {/* 4a — Robotics 4 Youth ambassadorship */}
      <Section tone="default" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ImagePlate
                src="/images/assets/asset20.jpg"
                alt="NGA students at a robotics competition"
                ratio="landscape"
                label="Robotics 4 Youth"
                className="shadow-xl"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline className="mb-5 text-accent-strong">
                Ambassador · Robotics 4 Youth
              </Overline>
              <h2 className="text-display-sm text-balance font-display text-foreground">
                Carrying the movement forward
              </h2>
              <div className="mt-6 space-y-5 text-pretty text-muted-foreground">
                <p>
                  NGA is an Ambassador for Robotics 4 Youth — a role we hold with
                  gladness and responsibility. It means our work reaches beyond
                  our own classrooms: encouraging more young people to discover
                  what they can build, and championing robotics as a place where
                  every child can find a seat at the table.
                </p>
                <p>
                  Being an ambassador shapes how we teach. We treat each project
                  as preparation not only for a contest, but for a life of
                  diligent, generous work — using technology to serve and to lift
                  others, never simply to impress.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-100 px-4 py-1.5 text-sm font-medium text-navy-800">
                  <Sparkles className="size-4" aria-hidden /> Early-years to senior
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-100 px-4 py-1.5 text-sm font-medium text-navy-800">
                  <Bot className="size-4" aria-hidden /> Hands-on from day one
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 4b — GIZ / Ministry maker lab */}
      <Section tone="muted" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal delay={0.08} className="lg:order-2">
              <ImagePlate
                src="/images/lab-main.jpg"
                alt="Inside the NGA robotic maker laboratory"
                ratio="landscape"
                label="The maker laboratory"
                className="shadow-xl"
              />
            </Reveal>
            <Reveal className="lg:order-1">
              <Overline className="mb-5">Built in partnership</Overline>
              <h2 className="text-display-sm text-balance font-display text-foreground">
                A laboratory built with national partners
              </h2>
              <div className="mt-6 space-y-5 text-pretty text-muted-foreground">
                <p>
                  Our robotic maker laboratory was made possible through
                  partnership with Rwanda&apos;s Ministry of ICT &amp; Innovation
                  and GIZ. Together we created a real workspace — tools, components
                  and room to make — where pupils can move from imagination to a
                  finished, working build.
                </p>
                <p>
                  That partnership is part of why NGA is recognised nationally for
                  its robotics. More importantly, it gives our students a space to
                  practise — to tinker, to test, and to keep going when a first
                  attempt does not work.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-4 py-1.5 text-sm font-medium text-gold-700">
                  <Cog className="size-4" aria-hidden /> Ministry of ICT &amp; Innovation
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-4 py-1.5 text-sm font-medium text-gold-700">
                  <Cpu className="size-4" aria-hidden /> GIZ
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 5 — Deep band: competing & showcasing */}
      <Section tone="deep" space="lg" className="overflow-hidden">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Overline className="mb-5 text-gold-400">
                Compete &amp; showcase
              </Overline>
              <h2 className="text-display-sm text-balance font-display font-bold leading-[1.05] text-white md:text-display-md">
                From the workbench to the arena
              </h2>
              <p className="mt-6 max-w-xl text-lead text-pretty text-white/70">
                Competitions give our students a deadline, an audience and a
                reason to refine. They learn to present their thinking, to handle
                pressure with grace, and to celebrate one another&apos;s work —
                whatever the result on the day.
              </p>
              <p className="mt-4 max-w-xl text-pretty text-white/60">
                Showcasing matters just as much: explaining a build to a curious
                younger pupil or a visiting parent turns knowledge into
                generosity.
              </p>
              <div className="mt-8">
                <Button asChild variant="accent" size="lg" withArrow>
                  <Link href="/innovation/competitions">
                    Explore competitions
                  </Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <ImagePlate
                src="/images/nga/event-robotics.png"
                alt="NGA robotics team showcasing their build"
                ratio="portrait"
                label="On the floor"
                className="shadow-2xl"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 6 — Closing CTA */}
      <CTASection
        title="Raise a maker, a thinker, a team player"
        description="Come and see the maker laboratory for yourself, and discover how robotics shapes confident, curious children at New Generation Academy."
      />
    </>
  );
}
