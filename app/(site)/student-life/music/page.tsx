import type { Metadata } from "next";
import Link from "next/link";
import {
  Mic2,
  Music2,
  Piano,
  Guitar,
  Drum,
  ListMusic,
  Users,
  HeartHandshake,
  Sparkles,
  Smile,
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
  title: "Music",
  description:
    "Music at New Generation Academy — choir, worship, instrumental tuition and ensembles that help every child find a voice within a Christ-centred education.",
};

const offerings = [
  {
    icon: Mic2,
    title: "Choir",
    body: "Voices brought together in harmony — learning to listen, blend and lead one another song by song.",
  },
  {
    icon: Music2,
    title: "Worship & praise band",
    body: "A heart of our musical life: leading the school family in worship through assemblies and gatherings.",
  },
  {
    icon: Piano,
    title: "Keyboard tuition",
    body: "Foundations at the keyboard — rhythm, melody and the patient discipline of daily practice.",
  },
  {
    icon: Guitar,
    title: "Guitar tuition",
    body: "Chords, accompaniment and the confidence to play alongside others, from first strums onward.",
  },
  {
    icon: Drum,
    title: "Percussion",
    body: "Timing, listening and the joy of keeping a group together — the steady pulse behind every ensemble.",
  },
  {
    icon: ListMusic,
    title: "Music theory",
    body: "Reading, writing and understanding music — the language that lets young musicians grow with intention.",
  },
  {
    icon: Users,
    title: "Ensembles",
    body: "Small groups where pupils make music together, learning to share a stage and a single sound.",
  },
];

const buildingBlocks = [
  {
    icon: Sparkles,
    title: "Confidence",
    body: "Stepping forward to sing or play teaches a child that their voice matters — and can be offered with courage.",
  },
  {
    icon: HeartHandshake,
    title: "Discipline",
    body: "Returning to practice, listening closely and refining a part forms patient, attentive habits of the heart.",
  },
  {
    icon: Smile,
    title: "Joy & community",
    body: "Music made together knits a class into a family, turning ordinary days into shared celebration.",
  },
];

export default function MusicPage() {
  return (
    <>
      <PageHero
        overline="Student Life · Music"
        title="Finding a voice through music"
        description="At New Generation Academy, music is a place to grow — where every child is encouraged to listen, create and give thanks together."
        image="/images/assets/asset18.jpg"
        imageAlt="New Generation Academy students gathered on campus"
        crumbs={[{ label: "Student Life", href: "/student-life" }]}
      />

      {/* Lead intro */}
      <Section tone="default">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>Why music matters</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground md:text-display-md">
                In a Christ-centred education, music is more than a subject — it is{" "}
                <span className="text-primary">a way of giving thanks</span>, of
                working together, and of discovering gifts a child did not know
                they had.
              </p>
              <p className="mt-8 max-w-2xl text-pretty text-lg text-muted-foreground">
                From the youngest singers in Nursery to confident performers in
                Secondary, we want every learner to experience the wonder of
                making music — and to use their voice with humility, excellence
                and joy.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Offerings grid */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="What we offer"
            title="Ways to make music at NGA"
            description="A growing musical programme that meets children where they are and gently stretches them further."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {offerings.map((o) => (
              <RevealChild
                key={o.title}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                  <o.icon className="size-5" />
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {o.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{o.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Performances — image + text */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="On stage together"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>Performances & assemblies</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Moments to share what they have learned
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Music finds its home in the life of the school — leading worship
                in assemblies, marking the rhythms of the year, and gathering
                families together for moments of celebration.
              </p>
              <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
                Each performance is less about applause than about courage: a
                child standing before their community to offer something they
                have practised, prepared and made their own.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* School concerts & celebrations — reversed image + text */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal delay={0.08} className="lg:order-2 lg:justify-self-end">
              <Overline>Concerts & celebrations</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Celebrating the year in song
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Across the year, school concerts and celebrations bring choirs,
                ensembles and the worship band together — pupils of every age
                contributing their part to one joyful sound.
              </p>
              <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
                These gatherings are a window into the heart of NGA: faith,
                effort and friendship made audible, and a community giving thanks
                together.
              </p>
              <div className="mt-8">
                <Button asChild variant="outline" size="lg" withArrow>
                  <Link href="/news/events">See upcoming events</Link>
                </Button>
              </div>
            </Reveal>
            <Reveal className="lg:order-1 relative">
              <ImagePlate
                ratio="landscape"
                seed={3}
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="A community in song"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* How music forms the child — deep band */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 size-[34rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.45), transparent 65%)",
          }}
        />
        <Container className="relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Overline className="justify-center text-gold-400">
              More than music
            </Overline>
            <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-white md:text-display-md">
              What a child carries off the stage
            </h2>
            <p className="mt-6 text-pretty text-lg text-white/70">
              The lasting gift of music is rarely the performance itself — it is
              the confidence, discipline and joy that take root along the way.
            </p>
          </Reveal>
          <Reveal
            stagger
            className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3"
          >
            {buildingBlocks.map((b) => (
              <RevealChild
                key={b.title}
                className="flex flex-col gap-4 bg-navy-950 p-8 lg:p-10"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-gold-500 text-navy-900">
                  <b.icon className="size-6" />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  {b.title}
                </h3>
                <p className="text-pretty text-white/60">{b.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Help your child find their voice"
        description="Discover how music, faith and friendship come together in everyday life at New Generation Academy in Rugando, Kigali."
      />
    </>
  );
}
