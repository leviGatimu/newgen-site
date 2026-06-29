import type { Metadata } from "next";
import Link from "next/link";
import {
  Bell,
  CalendarDays,
  GraduationCap,
  Info,
  Megaphone,
  type LucideIcon,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { PageHero } from "@/components/brand/page-hero";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { announcements } from "@/content/announcements";

export const metadata: Metadata = {
  title: "Announcements",
  description:
    "Official announcements and notices from New Generation Academy — admissions, term dates, calendar updates and more.",
};

/** Map an announcement category to a brand icon. */
const categoryIcon: Record<string, LucideIcon> = {
  Admissions: GraduationCap,
  Calendar: CalendarDays,
  Families: Bell,
  Notice: Info,
};

const pinned = announcements.find((a) => a.pinned);
const rest = announcements.filter((a) => !a.pinned);

export default function AnnouncementsPage() {
  return (
    <>
      <PageHero
        overline="News & notices"
        title="Announcements"
        description="Official notices from New Generation Academy — admissions windows, term dates, calendar updates and the latest from across the school."
        image="/images/assets/asset18.jpg"
        imageAlt="An NGA student holding the Rwandan flag"
        crumbs={[
          { label: "News", href: "/news" },
          { label: "Announcements", href: "/news/announcements" },
        ]}
      />

      {/* Pinned / featured announcement */}
      {pinned && (
        <Section tone="default" space="md">
          <Container>
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-muted p-8 sm:p-10 lg:p-12">
                {/* Gold glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full opacity-40 blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(212,175,55,0.5), transparent 70%)",
                  }}
                />
                <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-strong">
                      <Megaphone className="size-3.5" aria-hidden />
                      Pinned · {pinned.category}
                    </span>
                    <h2 className="mt-5 max-w-2xl text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-foreground">
                      {pinned.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-pretty text-lead text-muted-foreground">
                      {pinned.excerpt}
                    </p>
                    <p className="mt-4 font-mono text-sm font-medium uppercase tracking-wider text-accent-strong">
                      {pinned.date}
                    </p>
                  </div>
                  {pinned.href && (
                    <div className="shrink-0">
                      <Button asChild variant="accent" size="lg" withArrow>
                        <a
                          href={pinned.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Apply to the Coding Academy
                        </a>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          </Container>
        </Section>
      )}

      {/* All other announcements */}
      <Section tone="muted" space="md">
        <Container width="narrow">
          <SectionHeader
            overline="Latest notices"
            title="More from across the school"
            description="A running list of recent announcements. Some items below are illustrative placeholders shown while the school publishes its live notices."
          />

          <Reveal as="ul" stagger className="mt-12 flex flex-col gap-4">
            {rest.map((item) => {
              const Icon = categoryIcon[item.category] ?? Info;
              const external = item.href?.startsWith("http");
              return (
                <RevealChild
                  as="li"
                  key={item.title}
                  className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/40 sm:p-7"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-strong">
                      <Icon className="size-3.5" aria-hidden />
                      {item.category}
                    </span>
                    <span
                      aria-hidden
                      className="h-1 w-1 rounded-full bg-border-strong"
                    />
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="mt-4 text-pretty font-display text-xl font-semibold leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-pretty text-muted-foreground">
                    {item.excerpt}
                  </p>
                  {item.href && (
                    <Link
                      href={item.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-accent-strong"
                    >
                      Learn more
                    </Link>
                  )}
                </RevealChild>
              );
            })}
          </Reveal>

          <Reveal className="mt-10">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Bell className="size-4 shrink-0 text-accent-strong" aria-hidden />
              Looking for press coverage instead?{" "}
              <Link href="/news" className="link-underline text-foreground">
                Visit the News hub
              </Link>
            </p>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        overline="Admissions open · 2026"
        title="Don't miss the next announcement"
        description="From admissions windows to term dates, the most important updates are posted here first — and shared with our school community."
      />
    </>
  );
}
