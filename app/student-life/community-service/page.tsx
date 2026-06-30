import type { Metadata } from "next";
import Link from "next/link";
import {
  HandHeart,
  Leaf,
  HeartHandshake,
  Users,
  Gift,
  Lightbulb,
  Sprout,
  Compass,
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
  title: "Community Service",
  description:
    "At New Generation Academy, service is faith in action. Discover how our learners give, care and serve — putting Christ-centred values to work in Kigali and beyond.",
};

const serviceThemes = [
  {
    icon: HandHeart,
    title: "Local outreach",
    body: "Stepping beyond the school gate to meet real needs in our neighbourhood — learning that compassion is something you do, not only something you feel.",
  },
  {
    icon: Leaf,
    title: "Environmental care",
    body: "Tending the world we have been given — keeping our campus green, reducing waste and forming habits of stewardship that last a lifetime.",
  },
  {
    icon: HeartHandshake,
    title: "Caring for the vulnerable",
    body: "Turning toward those who are often overlooked, so our learners grow in tenderness, dignity and a heart that notices the person in front of them.",
  },
  {
    icon: Users,
    title: "Peer support & mentoring",
    body: "Older learners walking alongside younger ones — encouragement, listening and quiet help that builds belonging across every year group.",
  },
  {
    icon: Gift,
    title: "Charity & giving drives",
    body: "Collecting, sharing and giving cheerfully — practising generosity together so that kindness becomes a shared, joyful habit.",
  },
  {
    icon: Lightbulb,
    title: "Service learning projects",
    body: "Connecting the classroom to the community, where lessons become action and learners discover how their gifts can serve a real purpose.",
  },
];

const wovenIn = [
  "Service framed as an everyday response to faith, not an occasional event.",
  "Opportunities to give and care shared across Nursery through Secondary.",
  "Reflection that helps learners connect what they do with why it matters.",
];

const formed = [
  {
    icon: Sprout,
    title: "Humility",
    body: "Serving without applause teaches our learners that no task is beneath them and every person is worth their care.",
  },
  {
    icon: Compass,
    title: "Responsibility",
    body: "Following through on a commitment to others builds reliability — the quiet integrity of doing what you said you would do.",
  },
  {
    icon: HeartHandshake,
    title: "Compassion",
    body: "Drawing near to real needs softens the heart and shapes young people who lead with empathy wherever life takes them.",
  },
];

export default function CommunityServicePage() {
  return (
    <>
      <PageHero
        overline="Student Life · Community Service"
        title="Faith in action, service in practice"
        description="At NGA, serving others is where belief becomes visible. Our learners are encouraged to give their time, attention and gifts for the good of the people and places around them."
        image="/images/assets/asset12.jpg"
        imageAlt="New Generation Academy learners serving together"
        crumbs={[{ label: "Student Life", href: "/student-life" }]}
      />

      {/* Lead intro */}
      <Section tone="default">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <Reveal className="md:pt-3">
              <Overline>Rooted in our mission</Overline>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground md:text-display-md">
                Our mission is to serve and{" "}
                <span className="text-primary">impact the community</span> — so
                service is not an extra at NGA, it is part of who we are.
              </p>
              <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
                As a Christ-centred school in Rugando, Kigali, we believe a good
                education forms more than able minds — it forms generous hearts.
                From our youngest learners in Nursery through to Secondary,
                children are invited to look outward, to notice need, and to
                respond with practical love. Service is how the values we teach
                in the classroom take root in the world.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Service themes grid */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Ways we serve"
            title="Service that meets real needs"
            description="A breadth of opportunities invites every learner to discover the joy of giving — close to home and across our wider community."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {serviceThemes.map((theme) => (
              <RevealChild
                key={theme.title}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy-100 text-navy-800">
                  <theme.icon className="size-5" />
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {theme.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{theme.body}</p>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Woven into school life — image + text */}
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
                label="Serving together"
                src="/images/assets/asset9.jpg"
                alt="New Generation Academy learners working together to serve"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>Part of everyday life</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Service woven through the school year
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Rather than a single project, service runs as a thread through
                life at NGA. It shows up in small daily kindnesses, in shared
                drives that pull a whole class together, and in moments of
                reflection where learners pause to ask how they might help. The
                aim is simple: that serving others becomes natural, not unusual.
              </p>
              <ul className="mt-8 flex flex-col gap-4">
                {wovenIn.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-pretty text-muted-foreground"
                  >
                    <HandHeart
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

      {/* Learner-led generosity — text + image (reversed) */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal delay={0.08} className="order-2 lg:order-1">
              <Overline>Led by our learners</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground">
                Generosity that grows from the inside out
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Some of the most meaningful service begins with the learners
                themselves — an idea to help, a willingness to organise, a
                desire to include someone left out. We give space for that
                initiative to flourish, trusting young people to lead with
                kindness and to carry responsibility for one another. In
                serving, they discover gifts they did not know they had.
              </p>
            </Reveal>
            <Reveal className="order-1 lg:order-2">
              <ImagePlate
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="A culture of care"
                src="/images/assets/asset3.jpg"
                alt="New Generation Academy learners caring for their community"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Character formed through service — deep band */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 size-[34rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,118,27,0.45), transparent 65%)",
          }}
        />
        <Container className="relative">
          <Reveal className="max-w-2xl">
            <Overline className="text-gold-400">Service · a core value</Overline>
            <h2 className="mt-5 text-balance font-display text-display-sm font-bold leading-[1.1] tracking-tight text-white md:text-display-md">
              Character formed in the act of serving
            </h2>
            <p className="mt-6 text-pretty text-lg text-white/70">
              Service is one of the core values at the heart of NGA. When
              learners give of themselves for others, something is shaped in
              them that lasts far longer than any single act of help.
            </p>
          </Reveal>
          <Reveal
            stagger
            className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3"
          >
            {formed.map((trait) => (
              <RevealChild
                key={trait.title}
                className="flex flex-col gap-4 bg-navy-950 p-8 lg:p-10"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-gold-500 text-navy-900">
                  <trait.icon className="size-6" />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  {trait.title}
                </h3>
                <p className="text-pretty text-white/60">{trait.body}</p>
              </RevealChild>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="mt-12 flex items-center gap-3 text-white/70">
            <Sparkles className="size-5 shrink-0 text-gold-400" aria-hidden />
            <p className="text-pretty">
              Faith, excellence and service — the values we carry from the
              classroom into the life of our community.
            </p>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="See service and faith come alive at NGA"
        description="Visit our campus in Rugando, Kigali and discover how Christ-centred values shape learners who are ready to serve and impact their community."
      />
    </>
  );
}
