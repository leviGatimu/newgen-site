import Link from "next/link";
import { Flame } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { ImagePlate } from "@/components/brand/image-plate";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const milestones = [
  {
    no: "01",
    kicker: "Artificial Intelligence",
    title: "Africa's first IOAI hub",
    body: "We host the International Olympiad in AI alongside UNESCO and Rwanda's Ministry of ICT — putting our students on a global stage.",
  },
  {
    no: "02",
    kicker: "Robotics",
    title: "Robotics 4 Youth ambassador",
    body: "Appointed by the Government of Rwanda to champion the national robotics programme for young people across the country.",
  },
  {
    no: "03",
    kicker: "Making",
    title: "On-campus maker lab",
    body: "A robotic maker laboratory built with the Ministry of ICT & Innovation and GIZ, where ideas become working prototypes.",
  },
];

export function Innovation() {
  return (
    <Section tone="deep" className="grain overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-10 size-[40rem] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(232,118,27,0.55), rgba(212,175,55,0.15) 45%, transparent 70%)",
        }}
      />
      <Container className="relative">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Overline className="text-gold-400">The Innovation Hub</Overline>
            <h2 className="mt-6 text-balance font-display text-display-md font-bold leading-[1.04] tracking-tight text-white">
              Rwanda&rsquo;s young innovators are made here
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-end gap-6 lg:col-span-5">
            <p className="text-pretty text-white/70">
              Technology isn&rsquo;t an after-school club at NGA — it runs through
              the whole school. From Nursery upward, students learn to imagine,
              code and build, supported by national and global partners.
            </p>
            <Button asChild variant="accent" withArrow className="self-start">
              <Link href="/innovation">Explore the Innovation Hub</Link>
            </Button>
          </Reveal>
        </div>

        {/* Big feature image */}
        <Reveal className="relative mt-14 overflow-hidden rounded-[1.75rem] ring-1 ring-white/10">
          <div className="relative h-[20rem] sm:h-[26rem] lg:h-[32rem]">
            <ImagePlate
              ratio="auto"
              src="/images/assets/asset7.jpeg"
              alt="An NGA student presenting an innovation project"
              parallax
              rounded={false}
              className="h-full"
              sizes="(max-width: 1024px) 100vw, 1200px"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/35 to-transparent"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute bottom-6 left-6 flex items-center gap-3.5 rounded-2xl border border-white/15 bg-navy-950/70 p-4 pr-6 backdrop-blur-md sm:bottom-8 sm:left-8">
            <span className="grid size-11 place-items-center rounded-xl bg-gold-500 text-navy-900">
              <Flame className="size-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-bold text-white">
                Africa&rsquo;s first
              </span>
              <span className="text-xs text-white/70">
                International Olympiad in AI hub
              </span>
            </span>
          </div>
        </Reveal>

        {/* Milestone cards */}
        <Reveal stagger className="mt-6 grid gap-5 md:grid-cols-3">
          {milestones.map((m) => (
            <RevealChild
              key={m.no}
              className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors hover:bg-white/[0.07]"
            >
              <div className="flex items-center justify-between">
                <span className="overline text-gold-400">{m.kicker}</span>
                <span className="font-mono text-sm text-white/35">{m.no}</span>
              </div>
              <h3 className="font-display text-xl font-bold leading-snug text-white">
                {m.title}
              </h3>
              <p className="text-sm text-pretty text-white/60">{m.body}</p>
            </RevealChild>
          ))}
        </Reveal>

        <p className="mt-10 text-center text-sm text-white/45">
          In partnership with the Ministry of ICT &amp; Innovation · GIZ ·
          UNESCO · Rwanda Coding Academy
        </p>
      </Container>
    </Section>
  );
}
