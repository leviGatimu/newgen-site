import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Bus,
  Clock,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Shirt,
  Sparkles,
  Utensils,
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
  title: "Parent Guide",
  description:
    "A practical guide for parents at New Generation Academy — the school day, uniform, meals, transport, communication, pastoral care, faith and the Cambridge curriculum.",
};

const dayToDay = [
  {
    icon: Clock,
    title: "The school day & hours",
    body: "School runs on weekdays during term time, with a settled daily rhythm of lessons, breaks and supervised arrival and pick-up windows.",
  },
  {
    icon: Shirt,
    title: "Uniform",
    body: "Children wear a smart, comfortable NGA uniform with sensible shoes. We share the full uniform list and where to buy it once your child is enrolled.",
  },
  {
    icon: Utensils,
    title: "Meals",
    body: "Nutritious meals and snacks keep young learners fuelled through the day. We cater thoughtfully and can talk through any dietary needs or allergies.",
  },
  {
    icon: Bus,
    title: "Transport",
    body: "Many families travel to our Rugando campus by car or by school transport. We help you plan a safe, reliable route to and from school.",
  },
  {
    icon: MessageCircle,
    title: "Communication with the school",
    body: "We keep parents close through regular updates, newsletters and parent meetings — and a friendly office that is always happy to hear from you.",
  },
  {
    icon: HeartHandshake,
    title: "Pastoral & wellbeing care",
    body: "Every child is known and cared for. Our pastoral team watches over each learner's happiness, friendships and emotional wellbeing.",
  },
  {
    icon: Sparkles,
    title: "Faith & character",
    body: "As a Christ-centred school, faith and character are woven through daily life — shaping kind, honest and confident young people.",
  },
  {
    icon: BookOpen,
    title: "Cambridge curriculum & homework",
    body: "We follow the Cambridge curriculum with a STEM-driven focus. Age-appropriate homework reinforces learning and builds steady, independent habits.",
  },
];

export default async function ParentGuidePage() {
  const settings = await getSettings();
  return (
    <>
      <PageHero
        overline="Admissions"
        title="A guide for parents"
        description="Everything you need to feel at home at New Generation Academy — the practical side of life at our Christ-centred Cambridge school in Rugando, Kigali."
        image="/images/nga/photo-1.jpg"
        imageAlt="Early-years children at New Generation Academy"
        crumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Parent Guide", href: "/admissions/parent-guide" },
        ]}
      />

      {/* Intro — partnering with families */}
      <Section tone="default">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>Partnering with families</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground md:text-display-md">
                Education works best when{" "}
                <span className="text-primary">home and school</span> walk
                together. This guide answers the everyday questions so you can
                settle in with confidence.
              </p>
              <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
                From the first morning drop-off to homework at the kitchen
                table, we want family life and school life to fit together
                gently. The notes below give you a feel for how our days work —
                and our team is always close by when you need us.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Day to day — grid of cards */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Day to day"
            title="Life at NGA, from morning to home time"
            description="A snapshot of how everyday school life works. Exact details — hours, uniform lists, fees and term dates — are shared with you on enrolment."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {dayToDay.map((item) => (
              <RevealChild
                key={item.title}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                  <item.icon className="size-5" />
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{item.body}</p>
              </RevealChild>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-12 max-w-2xl text-pretty text-sm text-muted-foreground">
              Please note: the descriptions above are illustrative. Confirmed
              timings, prices, transport options and term dates are provided in
              your welcome pack once a place is offered and accepted.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* We're here to help — contact band */}
      <Section tone="deep" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-1/2 size-[34rem] -translate-y-1/2 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.5), rgba(212,175,55,0.16) 45%, transparent 70%)",
          }}
        />
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline className="text-gold-400">We&rsquo;re here to help</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-white md:text-display-md">
                Still have a question? Talk to a real person.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-white/70">
                Our admissions team loves helping families find their feet. Reach
                out by email or phone, or browse the questions other parents ask
                most often.
              </p>
              <div className="mt-8">
                <Button asChild variant="onDark" size="lg" withArrow>
                  <Link href="/admissions/faqs">Read the FAQs</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
                <p className="font-display text-xl font-semibold text-white">
                  Get in touch
                </p>
                <p className="mt-2 text-sm text-white/60">
                  We aim to answer every family warmly and promptly.
                </p>
                <ul className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/80">
                  <li className="flex items-center gap-3">
                    <MessageCircle
                      className="size-4 shrink-0 text-gold-400"
                      aria-hidden
                    />
                    <a
                      href={`mailto:${settings.email}`}
                      className="link-underline"
                    >
                      {settings.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <ShieldCheck
                      className="size-4 shrink-0 text-gold-400"
                      aria-hidden
                    />
                    <a
                      href={`tel:${settings.phone}`}
                      className="link-underline"
                    >
                      {settings.phone}
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection
        title="Ready to picture your child here?"
        description="Book a visit to our Rugando campus and see the everyday care, faith and curiosity that shape life at NGA."
      />
    </>
  );
}
