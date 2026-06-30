import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  Apple,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Droplets,
  BookOpenCheck,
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
  title: "Health & Wellbeing",
  description:
    "At New Generation Academy, every child is cared for in body and mind — first aid, nutritious meals, clean facilities and a safe, Christ-centred campus where learners feel known and looked after.",
};

const provisions = [
  {
    icon: Stethoscope,
    title: "School clinic & first aid",
    body: "A calm, ready space for everyday care — minor scrapes, sudden temperatures or a moment of rest — with prompt attention and a clear line of communication home.",
  },
  {
    icon: ShieldCheck,
    title: "Trained staff & safeguarding",
    body: "Caring adults who are attentive to each child's wellbeing, with safeguarding woven through daily routines so that every learner is protected and known.",
  },
  {
    icon: Apple,
    title: "Nutritious meals",
    body: "Wholesome, balanced food to fuel growing bodies and busy minds — because a well-fed child learns, plays and rests better through the day.",
  },
  {
    icon: Droplets,
    title: "Hygiene & clean facilities",
    body: "Clean, well-kept washrooms and learning spaces, with simple daily habits of handwashing and care that help keep our whole community healthy.",
  },
  {
    icon: Activity,
    title: "Physical activity & rest",
    body: "Movement, play and quiet downtime built into the rhythm of the day — room to run, to breathe, and to settle, so energy and calm are kept in balance.",
  },
  {
    icon: BookOpenCheck,
    title: "Health education",
    body: "Age-appropriate guidance on hygiene, nutrition and looking after themselves and one another — gentle lessons that grow into lifelong habits.",
  },
];

export default function HealthPage() {
  return (
    <>
      <PageHero
        overline="Student Life · Health & Wellbeing"
        title="Safe, healthy, cared for"
        description="At New Generation Academy we look after the whole child — body and mind — in a warm, Christ-centred community where every learner is known, protected and free to flourish."
        image="/images/assets/asset12.jpg"
        imageAlt="New Generation Academy learners on a safe, welcoming campus"
        crumbs={[{ label: "Student Life", href: "/student-life" }]}
      />

      {/* Lead intro */}
      <Section tone="default">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>Caring for the whole child</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground md:text-display-md">
                A child learns best when they feel{" "}
                <span className="text-primary">safe, well and truly cared for</span>{" "}
                — so wellbeing is at the heart of life at NGA.
              </p>
              <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
                We believe each learner is made in God&apos;s image and worthy of
                tender, attentive care. Looking after body and mind is not an
                add-on to learning — it is the ground it grows in. From a warm
                welcome each morning to a steady, watchful presence through the
                day, we tend to the whole child so that every heart and mind can
                thrive.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Provisions grid */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="How we care"
            title="A circle of everyday care"
            description="Practical, dependable provisions that surround each child with health, safety and reassurance — the quiet things that let learning and play come easily."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {provisions.map((p) => (
              <RevealChild
                key={p.title}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                  <p.icon className="size-5" />
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {p.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{p.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Safe, nurturing campus — image + text band */}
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
                label="A safe, welcoming campus"
                seed={3}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>A nurturing place</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                A campus where children feel held and safe
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Our Rugando campus in Kigali is shaped to feel calm, ordered and
                kind. Clean, well-tended spaces, supervised play and familiar,
                caring faces give learners the security to be curious and brave.
                Here, watchfulness is gentle, not heavy — children know an adult
                is always near, ready to help.
              </p>
              <ul className="mt-8 flex flex-col gap-4">
                {[
                  "Supervised, age-appropriate spaces from Nursery through to Secondary.",
                  "Calm routines and clear, caring lines of communication with home.",
                  "A community where every child is known by name and looked out for.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-pretty text-muted-foreground"
                  >
                    <Sun
                      className="mt-1 size-5 shrink-0 text-accent-strong"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <Button asChild variant="outline" size="lg" withArrow>
                  <Link href="/student-life">Explore student life</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Counselling link — muted band */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <span className="grid size-12 place-items-center rounded-xl bg-gold-100 text-gold-700">
                <HeartHandshake className="size-6" />
              </span>
              <Overline className="mt-6">Caring for the heart</Overline>
              <h2 className="mt-5 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Emotional wellbeing matters too
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Health is more than the body. When a child is anxious, grieving
                or simply finding things hard, they need someone to listen. Our
                pastoral and counselling care offers a safe, confidential space
                where learners are heard, supported and reminded that they are
                deeply loved.
              </p>
              <div className="mt-9">
                <Button asChild variant="primary" size="lg" withArrow>
                  <Link href="/student-life/counselling">
                    Discover counselling &amp; pastoral care
                  </Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-8 text-pretty text-muted-foreground sm:p-10">
              <Sparkles className="mt-1 size-5 shrink-0 text-accent-strong" aria-hidden />
              <p>
                Body, soul and spirit are cared for together at NGA. A well child
                is one who is fed and rested, safe and supervised — and also
                heard, encouraged and gently pointed toward hope. That whole-child
                care is the heart of a Christ-centred education.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        title="See how we care for every child"
        description="Visit our campus in Rugando, Kigali and discover the warm, watchful environment where your child can be safe, healthy and free to flourish."
      />
    </>
  );
}
