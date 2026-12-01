import type { Metadata } from "next";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Our History",
  description:
    "The journey of New Generation Academy — from a bold idea in Kigali to Africa's first IOAI hub and Rwanda's first private coding academy.",
};

const timeline = [
  {
    year: "The beginning",
    title: "A bold idea in Kigali",
    body: "New Generation Academy was founded to give young Rwandans a world-class, Christ-centred education — one that joins academic excellence with real technology, from Nursery all the way through Secondary.",
  },
  {
    year: "2024",
    title: "Leading AI education in Rwanda",
    body: "NGA hosted a delegation from UNESCO, Bulgaria and Rwanda's Ministry of ICT & Innovation — and was recognised as Africa's first International Olympiad in Artificial Intelligence (IOAI) hub.",
  },
  {
    year: "2025",
    title: "Ambassador for Robotics 4 Youth",
    body: "We partnered with the Ministry of ICT & Innovation and GIZ to build a robotic maker laboratory and champion the Government of Rwanda's national robotics programme for young people.",
  },
  {
    year: "2025",
    title: "Rwanda's first accredited private coding academy",
    body: "NGA became the first school in the country officially accredited to teach software programming and embedded systems as a trade — and opened applications to students.",
  },
  {
    year: "2026",
    title: "Launching the private coding program",
    body: "We launched what is recognised as Rwanda's first private-school coding program — specialised training for high-achieving secondary students, helping bridge Africa's digital skills gap.",
  },
  {
    year: "Today",
    title: "Only just getting started",
    body: "A fast-growing community of learners, makers and leaders — proudly Rwandan, globally connected, and with a great deal still to come.",
  },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero
        overline="About New Generation Academy"
        title="Our history"
        description="A young school with a remarkable head start — already making national and global headlines."
        image="/images/nga/event-ai.png"
        imageAlt="NGA hosting an international delegation"
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Intro */}
      <Section tone="default" space="md">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>How we got here</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground">
                In a few short years, NGA has gone from a bold idea to a school
                that helps shape Rwanda&rsquo;s place on the{" "}
                <span className="text-primary">global stage.</span>
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Timeline */}
      <Section tone="muted" space="md">
        <Container width="narrow">
          <ol className="relative">
            {/* track */}
            <div aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-border-strong to-transparent" />
            {timeline.map((item, i) => (
              <Reveal
                as="li"
                key={`${item.year}-${item.title}`}
                delay={i * 0.04}
                className="relative grid grid-cols-[auto_1fr] gap-x-7 pb-12 last:pb-0"
              >
                <span
                  aria-hidden
                  className="relative z-10 mt-1.5 grid size-4 place-items-center rounded-full border-2 border-accent bg-background"
                >
                  <span className="size-1.5 rounded-full bg-accent" />
                </span>
                <div>
                  <span className="font-mono text-sm font-medium uppercase tracking-wider text-accent-strong">
                    {item.year}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-foreground sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-pretty text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <CTASection
        title="Be part of what comes next"
        description="The next chapter of the New Generation story is being written now — and there's a place in it for your child."
      />
    </>
  );
}
