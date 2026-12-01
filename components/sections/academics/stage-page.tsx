import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, type LucideIcon } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { ImagePlate } from "@/components/brand/image-plate";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

type Focus = { icon: LucideIcon; title: string; body: string };
type StageLink = { label: string; href: string };

export type StagePageProps = {
  stage: string;
  ages: string;
  title: string;
  description: string;
  hero: { src: string; alt: string };
  intro: { heading: string; paragraphs: string[] };
  photo: { src: string; alt: string; label: string };
  /** What the stage builds — three or four short pillars. */
  focus: Focus[];
  /** The Cambridge subject framework for the stage. */
  subjects: { heading: string; note: string; items: string[] };
  /** How technology and making show up at this stage at NGA. */
  innovation: { heading: string; body: string; href: string; cta: string };
  assessment: { heading: string; body: string };
  prev?: StageLink;
  next?: StageLink;
};

/** Shared layout for the Primary / Lower Secondary / Upper Secondary pages. */
export function StagePage(p: StagePageProps) {
  return (
    <>
      <PageHero
        overline={`Academics · ${p.stage} · ${p.ages}`}
        title={p.title}
        description={p.description}
        image={p.hero.src}
        imageAlt={p.hero.alt}
        crumbs={[{ label: "Academics", href: "/academics" }]}
      />

      {/* Intro */}
      <Section tone="default" space="md">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>{p.stage}</Overline>
              <h2 className="mt-6 text-balance text-display-sm text-foreground md:text-display-md">
                {p.intro.heading}
              </h2>
              <div className="mt-6 flex flex-col gap-4 text-pretty text-lg text-muted-foreground">
                {p.intro.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <ImagePlate
                src={p.photo.src}
                alt={p.photo.alt}
                label={p.photo.label}
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Focus */}
      <Section tone="muted" space="md">
        <Container>
          <SectionHeader
            overline="What this stage builds"
            title={`The heart of ${p.stage}`}
          />
          <Reveal
            stagger
            className={`mt-14 grid gap-5 sm:grid-cols-2 ${p.focus.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
          >
            {p.focus.map((f) => (
              <RevealChild
                key={f.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-7"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
                  <f.icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="text-pretty text-sm text-muted-foreground">{f.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Subjects + assessment */}
      <Section tone="default" space="md">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal className="rounded-2xl border border-border bg-card p-8 sm:p-10">
              <Overline>The curriculum</Overline>
              <h2 className="mt-5 font-display text-2xl font-bold text-foreground sm:text-3xl">
                {p.subjects.heading}
              </h2>
              <p className="mt-3 text-pretty text-muted-foreground">{p.subjects.note}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {p.subjects.items.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-700">
                      <Check className="size-3" aria-hidden />
                    </span>
                    <span className="text-foreground/90">{s}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08} className="rounded-2xl bg-muted p-8 sm:p-10">
              <Overline>Assessment</Overline>
              <h2 className="mt-5 font-display text-2xl font-bold text-foreground">
                {p.assessment.heading}
              </h2>
              <p className="mt-3 text-pretty text-muted-foreground">{p.assessment.body}</p>
              <Button asChild variant="link" withArrow className="mt-6">
                <Link href="/academics/assessment">How we assess</Link>
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Innovation layer */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <Container width="narrow" className="relative text-center">
          <Reveal>
            <Overline className="justify-center text-gold-400">The NGA difference</Overline>
            <h2 className="mt-6 text-balance font-display text-display-sm font-bold text-white md:text-display-md">
              {p.innovation.heading}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lead text-white/70">
              {p.innovation.body}
            </p>
            <Button asChild variant="accent" size="lg" withArrow className="mt-9">
              <Link href={p.innovation.href}>{p.innovation.cta}</Link>
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* Stage navigation */}
      <Section tone="default" space="sm">
        <Container>
          <nav
            aria-label="Other stages"
            className="grid gap-4 sm:grid-cols-2"
          >
            {p.prev ? (
              <Link
                href={p.prev.href}
                className="group flex items-center gap-4 rounded-2xl border border-border p-6 transition-colors hover:border-primary"
              >
                <ArrowLeft className="size-5 text-accent-strong transition-transform group-hover:-translate-x-1" aria-hidden />
                <span>
                  <span className="block text-xs text-muted-foreground">Previous stage</span>
                  <span className="font-display text-lg font-semibold text-foreground">{p.prev.label}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {p.next && (
              <Link
                href={p.next.href}
                className="group flex items-center justify-end gap-4 rounded-2xl border border-border p-6 text-right transition-colors hover:border-primary"
              >
                <span>
                  <span className="block text-xs text-muted-foreground">Next stage</span>
                  <span className="font-display text-lg font-semibold text-foreground">{p.next.label}</span>
                </span>
                <ArrowRight className="size-5 text-accent-strong transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            )}
          </nav>
        </Container>
      </Section>

      <CTASection
        title={`Is ${p.stage} at NGA right for your child?`}
        description="Come and see a lesson, meet the teachers and ask every question you have. Admissions will guide you through the next steps."
      />
    </>
  );
}
