import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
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
import { getOpenJobs, getSettings } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the team at New Generation Academy — a Christ-centred Cambridge school in Rugando, Kigali, where robotics, AI and coding are part of everyday teaching.",
};

const reasons = [
  {
    icon: HeartHandshake,
    title: "Purposeful community",
    body: "A Christ-centred staff room where colleagues hold high standards and genuine care for one another and every child.",
  },
  {
    icon: Cpu,
    title: "Real innovation",
    body: "Robotics, AI and coding are woven through everyday teaching — Africa's first IOAI hub and Rwanda's first private coding academy.",
  },
  {
    icon: GraduationCap,
    title: "Cambridge standards",
    body: "Teach an internationally recognised Cambridge curriculum with structured professional development behind you.",
  },
  {
    icon: Users,
    title: "Small classes",
    body: "Class sizes that let you actually know every student — their strengths, their struggles and how to move them forward.",
  },
  {
    icon: Rocket,
    title: "Modern campus & labs",
    body: "Bright classrooms and well-equipped teaching labs in Rugando, built for hands-on, project-driven learning.",
  },
  {
    icon: Sparkles,
    title: "Room to grow",
    body: "A team that backs ambitious ideas — bring your subject to life and shape how a young school teaches.",
  },
];

const steps = [
  {
    title: "Find your role",
    body: "Browse the current openings above, or reach out if you don't see an exact match — we're always glad to meet great educators.",
  },
  {
    title: "Send your application",
    body: "Email your CV and a short cover letter telling us why NGA is the right fit. Use the apply link to prefill the subject for us.",
  },
  {
    title: "Meet the team",
    body: "Shortlisted candidates are invited to visit our Rugando campus, meet colleagues and see our classrooms and labs first-hand.",
  },
];

function applyHref(email: string, role: string) {
  return `mailto:${email}?subject=${encodeURIComponent(
    `Application — ${role}`,
  )}`;
}

export default async function CareersPage() {
  const [openRoles, settings] = await Promise.all([getOpenJobs(), getSettings()]);
  return (
    <>
      <PageHero
        overline="About New Generation Academy"
        title="Join our team"
        description="Teach where faith, character and technology meet. Help raise a new generation of learners at a Christ-centred Cambridge school in Kigali."
        image="/images/lab-main.jpg"
        imageAlt="A teaching session at New Generation Academy"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Why work here */}
      <Section tone="default">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>Why work here</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground md:text-display-md">
                Bring your best to a school that pairs{" "}
                <span className="text-primary">Christ-centred values</span> with{" "}
                <span className="text-accent-strong">real innovation</span> —
                and is genuinely good to its people.
              </p>
            </Reveal>
          </div>

          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {reasons.map((r) => (
              <RevealChild
                key={r.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
                  <r.icon className="size-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {r.title}
                </h3>
                <p className="text-sm text-pretty text-muted-foreground">
                  {r.body}
                </p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Meet the team image band */}
      <Section tone="muted" space="md">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/showcase/school-community.jpg"
                alt="New Generation Academy staff and students outside the school building"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Our team"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>Life at NGA</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Educators who set high standards — and genuinely care.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                From Nursery to Secondary, our staff share one commitment: to
                educate, nurture and care for every child entrusted to us. If
                that sounds like you, we'd love to hear from you.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Open positions */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="Open positions"
            title="Current openings"
            description="Roles below are updated regularly. Don't see an exact match? Get in touch — we're always glad to meet great educators."
          />

          {openRoles.length === 0 && (
            <p className="mt-14 rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">
              There are no open positions right now — but we&rsquo;re always glad to hear from great educators.
            </p>
          )}
          <Reveal stagger className="mt-14 flex flex-col gap-4">
            {openRoles.map((role) => (
              <RevealChild
                key={role.title}
                className="group flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-border-strong sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-8"
              >
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-pretty text-sm text-muted-foreground">
                    {role.summary}
                  </p>
                  {role.details && (
                    <details className="group/d mt-3">
                      <summary className="cursor-pointer list-none text-sm font-medium text-primary [&::-webkit-details-marker]:hidden">
                        <span className="group-open/d:hidden">Full description</span>
                        <span className="hidden group-open/d:inline">Hide description</span>
                      </summary>
                      <p className="mt-3 max-w-2xl whitespace-pre-line text-pretty text-sm text-muted-foreground">
                        {role.details}
                      </p>
                    </details>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="size-4 text-accent-strong" />
                      {role.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-4 text-accent-strong" />
                      {role.location}
                    </span>
                  </div>
                </div>
                <Button asChild variant="outline" className="shrink-0">
                  <a href={applyHref(settings.email, role.title)}>
                    Apply
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </Button>
              </RevealChild>
            ))}
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mt-8 text-sm text-muted-foreground">
              Current openings — updated regularly. Positions listed are
              representative of the roles we recruit for.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* How to apply */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/2 size-[30rem] -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.5), transparent 65%)",
          }}
        />
        <Container className="relative">
          <Reveal className="max-w-2xl">
            <Overline className="text-gold-400">How to apply</Overline>
            <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-white md:text-display-md">
              Three simple steps to join us.
            </h2>
          </Reveal>

          <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <RevealChild
                key={s.title}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm"
              >
                <span className="font-display text-2xl font-bold text-gold-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  {s.title}
                </h3>
                <p className="text-pretty text-sm text-white/65">{s.body}</p>
              </RevealChild>
            ))}
          </Reveal>

          <Reveal delay={0.08} className="mt-12 flex flex-wrap items-center gap-4">
            <Button asChild variant="accent" size="lg" withArrow>
              <a href={`mailto:${settings.email}`}>
                <Mail className="size-4" aria-hidden />
                Email {settings.email}
              </a>
            </Button>
            <Button asChild variant="onDark" size="lg">
              <Link href="/contact">Contact us</Link>
            </Button>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        overline="We're hiring"
        title="Don't see your role?"
        description="We're always glad to meet talented, caring educators. Tell us about yourself and how you'd like to contribute at NGA."
        primary={{ label: "Get in touch", href: "/contact" }}
      />
    </>
  );
}
