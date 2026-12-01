import type { Metadata } from "next";
import Link from "next/link";
import {
  HeartHandshake,
  Compass,
  GraduationCap,
  Church,
  Users,
  ShieldCheck,
  DoorOpen,
  MessageCircle,
  Sparkles,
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
  title: "Counselling & Pastoral Care",
  description:
    "Counselling and pastoral care at New Generation Academy — gentle, Christ-centred support that helps every child feel known, valued and cared for, from Nursery through Secondary.",
};

const supportAreas = [
  {
    icon: HeartHandshake,
    title: "Personal & emotional counselling",
    body: "A safe, unhurried space to talk through worries, friendships and feelings — listening first, with warmth and patience.",
  },
  {
    icon: Compass,
    title: "Academic guidance",
    body: "Encouragement and practical support when learning feels hard, helping each child find rhythm, confidence and a way forward.",
  },
  {
    icon: GraduationCap,
    title: "Careers & university guidance",
    body: "Gentle conversations about gifts, calling and next steps — supporting older learners as they prayerfully consider the future.",
  },
  {
    icon: Church,
    title: "Spiritual care & chaplaincy",
    body: "Prayer, reflection and Christ-centred encouragement, walking alongside each child as they grow in faith and character.",
  },
  {
    icon: Users,
    title: "Peer support",
    body: "A culture of kindness where older learners look out for younger ones, and friendship becomes a quiet form of care.",
  },
  {
    icon: ShieldCheck,
    title: "Safeguarding & confidentiality",
    body: "The wellbeing and dignity of every child come first. Concerns are handled with care, discretion and trusted oversight.",
  },
];

export default function CounsellingPage() {
  return (
    <>
      <PageHero
        overline="Student Life · Counselling"
        title="Every child known and supported"
        description="At New Generation Academy, pastoral care is woven through everyday life — a gentle, Christ-centred net of support so that no child carries a worry alone."
        image="/images/nga/secondary.jpg"
        imageAlt="New Generation Academy learners supported on campus"
        crumbs={[{ label: "Student Life", href: "/student-life" }]}
      />

      {/* Lead intro */}
      <Section tone="default">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>Care at the heart</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground md:text-display-md">
                We believe every child is{" "}
                <span className="text-primary">known, loved and made in God&rsquo;s image</span>{" "}
                — and deserves to feel safe enough to flourish.
              </p>
              <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
                Pastoral care at NGA begins with relationship. Grounded in our
                Christian faith, it means that each learner — from Nursery through
                Secondary — is known by name, watched over with kindness, and
                gently supported in mind, body and spirit. When a child feels seen
                and safe, learning, confidence and character can grow.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Support areas grid */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Ways we care"
            title="Support shaped around the whole child"
            description="Different children need different kinds of care at different times. Our pastoral support reaches gently across each part of school life."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {supportAreas.map((area) => (
              <RevealChild
                key={area.title}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                  <area.icon className="size-5" />
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {area.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{area.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Pastoral system — image + text */}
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
                label="Known by name"
                seed={3}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>How support works</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Form tutors and an open door
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Each learner belongs to a form group led by a tutor who comes to
                know them well — noticing the quiet days as well as the bright ones.
                That steady, familiar relationship is the first place a child can
                turn, and the first to gently raise a hand when more support might
                help.
              </p>
              <ul className="mt-8 flex flex-col gap-4">
                {[
                  "A form tutor who knows each child and follows their wellbeing over time.",
                  "An open-door culture, so worries can be shared early and without fear.",
                  "Teachers, chaplaincy and leadership working together around each learner.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-pretty text-muted-foreground"
                  >
                    <DoorOpen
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

      {/* Working with families — text + image (reversed) */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal delay={0.08} className="order-2 lg:order-1">
              <Overline>A circle of care</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Walking alongside families
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                The care a child receives at school is strongest when home and
                school move together. We keep our conversations with parents warm,
                honest and prayerful — sharing encouragement, listening to concerns,
                and partnering for the good of each learner. At NGA, no family
                walks the harder days alone.
              </p>
            </Reveal>
            <Reveal className="order-1 lg:order-2">
              <ImagePlate
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Home and school together"
                seed={5}
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* How to reach support */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="How to reach support"
            title="Reaching out is always welcome"
            description="If you or your child would value support, there is no worry too small. Here are gentle first steps."
          />
          <Reveal
            stagger
            className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-3"
          >
            {[
              {
                icon: MessageCircle,
                title: "Start with the form tutor",
                body: "A quiet word with your child's tutor is often the simplest place to begin — they will listen and help guide the next step.",
              },
              {
                icon: HeartHandshake,
                title: "Ask for pastoral support",
                body: "Let the school know you would welcome pastoral or chaplaincy care, and the right person will reach out with kindness.",
              },
              {
                icon: ShieldCheck,
                title: "Share a concern in confidence",
                body: "Concerns about wellbeing or safety are always taken seriously and handled with care, discretion and respect.",
              },
            ].map((step) => (
              <RevealChild
                key={step.title}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-7"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-gold-100 text-gold-700">
                  <step.icon className="size-5" />
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{step.body}</p>
              </RevealChild>
            ))}
          </Reveal>
          <Reveal
            delay={0.1}
            className="mt-12 flex flex-col gap-6 rounded-2xl bg-navy-100 p-8 text-navy-800 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <Sparkles className="mt-1 size-5 shrink-0 text-accent-strong" aria-hidden />
              <p className="max-w-xl text-pretty">
                Prefer to speak with us directly? Our team is glad to help — and
                for matters of physical wellbeing, our health and wellbeing page
                points the way.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" withArrow>
                <Link href="/contact">Contact us</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/student-life/health">Health &amp; wellbeing</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="A school where your child is known"
        description="Visit our campus in Rugando, Kigali and discover the warm, Christ-centred care that surrounds every learner at New Generation Academy."
      />
    </>
  );
}
