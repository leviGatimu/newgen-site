import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { NewsCard } from "@/components/brand/news-card";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getPress } from "@/lib/data/public";
import { getSettings } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Press",
  description:
    "New Generation Academy in the headlines — coverage from Rwanda's leading publications on the country's first private coding academy, AI education and global ambitions.",
};

export default async function PressPage() {
  const settings = await getSettings();
  const news = await getPress();
  const [lead, ...rest] = news;
  const email = settings.email;

  return (
    <>
      <PageHero
        overline="Press & media"
        title="In the press"
        description="When New Generation Academy makes news, it's about Rwandan students reaching further — and Rwanda's place on the global stage growing with them."
        image="/images/news-3.png"
        imageAlt="An NGA student presenting to visiting officials"
        crumbs={[
          { label: "News", href: "/news" },
          { label: "Press", href: "/news/press" },
        ]}
      />

      {/* Intro statement */}
      <Section tone="default" space="md">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>What they&rsquo;re saying</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground">
                From national newsrooms to the wider continent, NGA&rsquo;s work
                in coding, AI and innovation is{" "}
                <span className="text-primary">making headlines.</span>
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* In the press — article cards */}
      <Section tone="muted">
        <Container width="wide">
          <SectionHeader
            overline="In the press"
            title="NGA in the headlines"
            description="A selection of coverage from Rwanda's leading publications and beyond. Each story links to the original article."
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

      {/* Press enquiries */}
      <Section tone="default" space="md">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-8 rounded-2xl border border-border bg-card p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <Overline className="mb-5">Press enquiries</Overline>
                <h2 className="font-display text-display-sm font-bold leading-tight tracking-tight text-foreground">
                  Writing about NGA?
                </h2>
                <p className="mt-4 text-pretty text-muted-foreground">
                  For interviews, statements, photography or to arrange a visit
                  to our Kigali campus, our team is happy to help. We aim to
                  respond to media requests promptly.
                </p>
              </div>
              <div className="shrink-0">
                <Button asChild variant="primary" size="lg" withArrow>
                  <a href={`mailto:${email}`}>
                    <Mail className="size-4" aria-hidden />
                    {email}
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="See the school behind the stories"
        description="Visit our campus in Rugando, Kigali, meet our team, and discover the work that's putting New Generation Academy in the headlines."
      />
    </>
  );
}
