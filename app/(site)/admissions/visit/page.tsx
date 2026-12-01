import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck,
  Clock,
  Footprints,
  Mail,
  MapPin,
  MessageCircleQuestion,
  Phone,
  Users,
} from "lucide-react";
import { getSettings } from "@/lib/data/public";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Visit Campus",
  description:
    "Book a personal tour of New Generation Academy in Rugando, Kigali — meet our team, see the Innovation Hub and labs, and experience a Christ-centred Cambridge education first-hand.",
};

const steps = [
  {
    icon: Users,
    title: "Meet the team",
    body: "Sit down with our admissions team and educators to talk through your child's needs, our values and how NGA can support them.",
  },
  {
    icon: Footprints,
    title: "See the Innovation Hub & labs",
    body: "Walk through our STEM spaces — the Innovation Hub, robotics and coding labs where students build, code and create.",
  },
  {
    icon: CalendarCheck,
    title: "Sit in on Cambridge classrooms",
    body: "Experience our Cambridge curriculum in action, from Nursery to Secondary, and see how learning comes alive each day.",
  },
  {
    icon: MessageCircleQuestion,
    title: "Ask your questions",
    body: "Curriculum, faith, admissions, fees, transport — bring everything. We're here to give you honest, helpful answers.",
  },
];


const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  "New Generation Academy, Rugando, Kigali, Rwanda",
)}&z=15&output=embed`;

export default async function VisitPage() {
  const settings = await getSettings();
  const visitDetails = [
    {
      icon: Mail,
      label: "Email us",
      value: settings.email,
      href: `mailto:${settings.email}?subject=${encodeURIComponent(
        "Campus visit request",
      )}`,
    },
    {
      icon: Phone,
      label: "Call us",
      value: settings.phone,
      href: `tel:${settings.phone}`,
    },
    {
      icon: MapPin,
      label: "Find us",
      value: settings.address,
    },
  ];
  return (
    <>
      <PageHero
        overline="Admissions"
        title="Visit our campus"
        description="The best way to understand New Generation Academy is to experience it. Come see our community, our spaces and our students for yourself."
        image="/images/auditorium.jpg"
        imageAlt="New Generation Academy campus auditorium"
        crumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Visit", href: "/admissions/visit" },
        ]}
      />

      {/* Intro */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>Come and see</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                There&rsquo;s no substitute for{" "}
                <span className="text-primary">walking through our doors</span>.
              </h2>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                Photos and prospectuses only tell part of the story. A personal
                tour lets you feel the warmth of our community, see our
                Cambridge classrooms and STEM labs in action, and picture your
                child thriving here.
              </p>
              <p className="mt-4 text-pretty text-muted-foreground">
                Tours run on weekdays during term time, by appointment — so we
                can give you our full attention and tailor the visit to your
                family.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild variant="accent" size="lg" withArrow>
                  <a
                    href={`mailto:${settings.email}?subject=${encodeURIComponent(
                      "Campus visit request",
                    )}`}
                  >
                    Book your visit
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/admissions">Admissions overview</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/auditorium.jpg"
                alt="Visitors at New Generation Academy"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Our campus"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* What to expect */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            align="center"
            overline="On the day"
            title="What to expect on a tour"
            description="Every visit is personal, but here's a sense of what a typical tour of NGA looks like."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((s) => (
              <RevealChild
                key={s.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
                  <s.icon className="size-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="text-sm text-pretty text-muted-foreground">
                  {s.body}
                </p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Book your visit band */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-1/2 size-[30rem] -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.5), transparent 65%)",
          }}
        />
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline className="text-gold-400">Book your visit</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-white md:text-display-md">
                Arrange a tour that suits your family
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-white/70">
                Send us a quick note and we&rsquo;ll be in touch to confirm a
                day and time. Visits are available on weekdays during term time,
                by appointment.
              </p>
              <div className="mt-9">
                <Button asChild variant="accent" size="lg" withArrow>
                  <a
                    href={`mailto:${settings.email}?subject=${encodeURIComponent(
                      "Campus visit request",
                    )}`}
                  >
                    Request a campus visit
                  </a>
                </Button>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-white/60">
                <Clock className="size-4 shrink-0 text-gold-400" aria-hidden />
                Weekdays during term time, by appointment.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
                <p className="font-display text-xl font-semibold text-white">
                  Get in touch
                </p>
                <p className="mt-2 text-sm text-white/60">
                  We&rsquo;d love to welcome you to Rugando.
                </p>
                <ul className="mt-7 flex flex-col gap-5">
                  {visitDetails.map((d) => (
                    <li key={d.label} className="flex items-start gap-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold-400">
                        <d.icon className="size-5" />
                      </span>
                      <div>
                        <p className="overline text-white/50">{d.label}</p>
                        {d.href ? (
                          <a
                            href={d.href}
                            className="mt-1 block font-medium text-white link-underline"
                          >
                            {d.value}
                          </a>
                        ) : (
                          <p className="mt-1 font-medium text-white">
                            {d.value}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Map */}
      <Section tone="muted" space="sm">
        <Container width="wide">
          <SectionHeader
            overline="Getting here"
            title="Find us in Rugando, Kigali"
            description={settings.address}
          />
          <Reveal className="mt-12 overflow-hidden rounded-2xl border border-border shadow-sm">
            <iframe
              src={mapSrc}
              title="Map to New Generation Academy"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[26rem] w-full"
            />
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Ready to see NGA for yourself?"
        description="Book a personal tour of our Rugando campus and discover a Christ-centred, Cambridge education built for the next generation."
      />
    </>
  );
}
