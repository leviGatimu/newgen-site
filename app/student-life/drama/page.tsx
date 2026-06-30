import type { Metadata } from "next";
import Link from "next/link";
import {
  Drama,
  Mic2,
  Sparkles,
  Megaphone,
  Lightbulb,
  MessageSquareQuote,
  Users,
  Heart,
  ArrowUpRight,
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
  title: "Drama & Performing Arts",
  description:
    "Drama and performing arts at New Generation Academy — where pupils find their voice, grow in confidence and learn to tell stories with courage and grace, in a Christ-centred, Cambridge school in Kigali.",
};

const strands = [
  {
    icon: Drama,
    title: "School productions",
    blurb:
      "From first read-through to opening night, pupils carry a story together — learning lines, blocking scenes and trusting one another on the stage.",
  },
  {
    icon: Mic2,
    title: "Public speaking & oratory",
    blurb:
      "Pupils learn to stand, breathe and speak with conviction — shaping an argument, holding a room and honouring the audience in front of them.",
  },
  {
    icon: Sparkles,
    title: "Improvisation & workshops",
    blurb:
      "Playful, low-stakes exercises that loosen the imagination, sharpen instinct and teach young people to think — and respond — on their feet.",
  },
  {
    icon: Megaphone,
    title: "Assemblies & showcases",
    blurb:
      "Regular moments to perform for the wider community, where rehearsal becomes celebration and every contribution is seen and applauded.",
  },
  {
    icon: Lightbulb,
    title: "Backstage & production crew",
    blurb:
      "Lighting, sound, set and stage management — the unseen craft that teaches responsibility, teamwork and quiet excellence behind the curtain.",
  },
];

const skills = [
  {
    icon: MessageSquareQuote,
    title: "Communication",
    body: "Speaking clearly, listening closely and reading a room — gifts that serve a pupil long after the final bow, in interviews, in worship and in life.",
  },
  {
    icon: Users,
    title: "Teamwork",
    body: "A production only works when everyone plays their part. Pupils learn to depend on one another, to share the spotlight and to serve the whole.",
  },
  {
    icon: Heart,
    title: "Resilience",
    body: "Forgotten lines, missed cues and opening-night nerves all become teachers. Pupils discover that courage grows each time they step forward again.",
  },
];

export default function DramaPage() {
  return (
    <>
      <PageHero
        overline="Student Life · Drama"
        title="Confidence, voice and the stage"
        description="Drama and performing arts at New Generation Academy give every pupil room to express, to imagine and to grow — finding their voice in a community that cheers them on."
        image="/images/auditorium.jpg"
        imageAlt="The auditorium stage at New Generation Academy"
        crumbs={[{ label: "Student Life", href: "/student-life" }]}
      />

      {/* Lead intro */}
      <Section tone="default">
        <Container width="narrow">
          <Reveal>
            <Overline>Why drama matters</Overline>
            <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
              Stepping onto the stage, a child discovers a voice they did not
              know they had.
            </h2>
            <p className="mt-6 text-pretty text-lg text-muted-foreground">
              Drama is one of the most generous teachers in a school. To play a
              part is to stand in another&apos;s shoes — to grow in empathy, to
              listen, and to imagine a world beyond your own. To speak before an
              audience is to grow in confidence, learning that your voice is
              worth hearing.
            </p>
            <p className="mt-5 text-pretty text-lg text-muted-foreground">
              At NGA we hold the performing arts as part of a whole, Christ-centred
              education — a place where pupils tell stories with courage and
              grace, where creativity is celebrated, and where every child is
              given the room to flourish into who they are made to be.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Strands grid */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="What we do"
            title="Many ways to step into the spotlight"
            description="From the lead role to the lighting desk, there is a place for every pupil in the life of the stage."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {strands.map((s) => (
              <RevealChild key={s.title}>
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-gold-500/60">
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-navy-100 text-navy-800 transition-colors group-hover:bg-gold-100 group-hover:text-gold-700">
                      <s.icon className="size-6" />
                    </span>
                    <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-accent-strong" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-pretty text-muted-foreground">
                    {s.blurb}
                  </p>
                </div>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Annual productions — text + image */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>On the calendar</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                Productions that draw the whole community together
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Across the year, pupils work towards performances that families,
                friends and staff gather to share. The weeks of rehearsal matter
                as much as the night itself — friendships formed, perseverance
                tested and gifts uncovered along the way.
              </p>
              <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
                Younger and older pupils alike take part, so that the stage
                becomes a place where the whole school, from Nursery to
                Secondary, learns to celebrate one another.
              </p>
              <div className="mt-8">
                <Button asChild variant="outline" size="lg" withArrow>
                  <Link href="/student-life">Explore student life</Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Curtain up"
                seed={2}
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* The auditorium as a stage — image + text */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative lg:order-1">
              <ImagePlate
                src="/images/auditorium.jpg"
                alt="The auditorium at New Generation Academy set as a stage"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="The auditorium"
              />
            </Reveal>
            <Reveal delay={0.08} className="lg:order-2">
              <Overline>A room for performance</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                A stage at the heart of school life
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Our auditorium gives pupils a true stage — a space to gather, to
                rehearse and to perform before a live audience. Lights dim, a
                hush settles, and a young person steps forward to be seen and
                heard.
              </p>
              <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
                The same room hosts assemblies, worship and showcases, so that
                performance is woven naturally through the rhythm of the week —
                familiar, welcoming and full of possibility.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Transferable skills band */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="Skills for life"
            title="What the stage gives long after the applause"
            description="The performing arts shape character. The lessons learned in rehearsal travel with a pupil into every classroom, every team and every season ahead."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {skills.map((s) => (
              <RevealChild
                key={s.title}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                  <s.icon className="size-5" />
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{s.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Discover where your child's voice could grow"
        description="Visit our campus in Rugando, Kigali and see how drama and the performing arts form confident, creative and compassionate young people."
      />
    </>
  );
}
