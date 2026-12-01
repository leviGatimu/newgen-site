import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Megaphone,
  Newspaper,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { NewsCard } from "@/components/brand/news-card";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getBlogPosts, getPress } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Latest News",
  description:
    "The newsroom of New Generation Academy — press coverage, stories from the classroom and innovation lab, events and announcements from our Christ-centred Cambridge school in Kigali.",
};

const sections = [
  {
    icon: BookOpen,
    title: "Blog",
    description: "Stories and perspectives from our classrooms and labs.",
    href: "/news/blog",
  },
  {
    icon: Newspaper,
    title: "Press",
    description: "NGA in Rwanda's leading publications and beyond.",
    href: "/news/press",
  },
  {
    icon: CalendarDays,
    title: "Events",
    description: "Open days, showcases and dates for your diary.",
    href: "/news/events",
  },
  {
    icon: Megaphone,
    title: "Announcements",
    description: "Official notices and updates from the school.",
    href: "/news/announcements",
  },
];

export default async function NewsPage() {
  const [news, blog] = await Promise.all([getPress(), getBlogPosts(3)]);
  const [lead, ...rest] = news;

  return (
    <>
      <PageHero
        overline="News & stories"
        title="Latest news"
        description="Press coverage, stories from the classroom and innovation lab, and the milestones shaping a new generation of Rwandan thinkers, makers and leaders."
        image="/images/assets/asset7.jpeg"
        imageAlt="An NGA student presenting at a Making Ideas showcase"
        crumbs={[{ label: "News", href: "/news" }]}
      />

      {/* Featured — in the press */}
      <Section tone="muted">
        <Container width="wide">
          <SectionHeader
            overline="In the press"
            title="NGA in the headlines"
            description="What Rwanda's leading publications are saying about New Generation Academy."
          />
          <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {lead ? (
              <Reveal>
                <NewsCard item={lead} featured seed={0} />
              </Reveal>
            ) : (
              <p className="text-muted-foreground">No press coverage published yet.</p>
            )}
            <div className="flex flex-col gap-10">
              {rest.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08}>
                  <NewsCard item={item} seed={i + 3} />
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* From the blog */}
      <Section tone="default">
        <Container width="wide">
          <SectionHeader
            overline="From the blog"
            title="Stories from inside NGA"
            description="A closer look at how our students learn, build and grow — written by the team who teach them."
            aside={
              <Button asChild variant="outline" withArrow>
                <Link href="/news/blog">Read the blog</Link>
              </Button>
            }
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {blog.map((item, i) => (
              <RevealChild key={item.title}>
                <NewsCard item={item} seed={i + 7} />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Explore the newsroom */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            align="center"
            overline="Explore the newsroom"
            title="Find what you're looking for"
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {sections.map((s) => (
              <RevealChild key={s.title}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7 transition-colors hover:border-accent-strong/50"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
                    <s.icon className="size-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {s.title}
                  </h3>
                  <p className="text-sm text-pretty text-muted-foreground">
                    {s.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-primary">
                    Explore
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Want NGA news in your inbox?"
        description="Visit our campus in Rugando, Kigali, meet our team, and follow the journey of Africa's first International Olympiad in AI hub."
      />
    </>
  );
}
