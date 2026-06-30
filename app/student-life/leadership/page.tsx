import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Users,
  Flag,
  Crown,
  Handshake,
  Sparkles,
  Compass,
  HeartHandshake,
  GraduationCap,
  Megaphone,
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
  title: "Student Leadership",
  description:
    "Servant leadership at New Generation Academy — prefects, student council, house captains and peer mentors learning to lead by serving, in a Christ-centred, Cambridge school in Kigali.",
};

const roles = [
  {
    icon: ShieldCheck,
    title: "Prefect Body",
    blurb:
      "Trusted senior pupils who help the school run with care — modelling our values and supporting younger learners through the everyday rhythms of the day.",
  },
  {
    icon: Users,
    title: "Student Council",
    blurb:
      "An elected voice for every year group, bringing ideas and concerns to staff and helping shape the life of the school they are part of.",
  },
  {
    icon: Flag,
    title: "House Captains",
    blurb:
      "Pupils who rally their house with energy and grace — encouraging teammates, organising friendly competition and celebrating one another's gifts.",
  },
  {
    icon: Crown,
    title: "Head Boy & Head Girl",
    blurb:
      "Senior representatives of the whole student body, leading by example and speaking for their peers at gatherings and key school moments.",
  },
  {
    icon: HeartHandshake,
    title: "Peer Mentors",
    blurb:
      "Older pupils who walk alongside the younger ones — a listening ear, a steady hand and a friendly face in the corridor.",
  },
  {
    icon: Megaphone,
    title: "Club Leaders",
    blurb:
      "Learners who take the reins of a society or team — planning, inviting others in and growing in initiative as they serve a shared passion.",
  },
];

const development = [
  {
    overline: "Training",
    title: "Leadership is taught, not assumed",
    body: "Before pupils take on a role they are formed for it — learning what it means to serve, to listen and to carry responsibility well. We ground leadership in the example of Christ, who came not to be served but to serve, so that authority is always shaped by humility.",
    image: "/images/assets/asset10.jpeg",
    alt: "NGA pupils learning together",
    label: "Formed to serve",
  },
  {
    overline: "Responsibility",
    title: "Trusted with real things",
    body: "Our student leaders are given genuine responsibility — welcoming visitors, supporting assemblies, caring for younger learners and helping the everyday life of the school run smoothly. Responsibility, given generously and held faithfully, is where character grows.",
    image: "/images/assets/asset13.jpg",
    alt: "NGA students taking responsibility on campus",
    label: "Trusted to lead",
  },
  {
    overline: "Mentoring",
    title: "No leader walks alone",
    body: "Every leader is mentored by a member of staff who prays for them, encourages them and helps them reflect. Older pupils mentor younger ones in turn, so that leadership becomes a chain of care passed down through the school.",
    image: "/images/assets/asset19.jpeg",
    alt: "An NGA mentor encouraging a pupil",
    label: "Walking alongside",
  },
];

const pathway = [
  {
    icon: Sparkles,
    stage: "Junior years",
    title: "Small responsibilities, faithfully held",
    body: "It begins early — tidying a classroom, helping a friend, leading a line. Younger pupils discover that being trusted with little things is the first step of leadership.",
  },
  {
    icon: Compass,
    stage: "Middle years",
    title: "Initiative and voice",
    body: "As confidence grows, learners join clubs, represent their class and take the initiative — finding their voice and learning to work with and for others.",
  },
  {
    icon: Handshake,
    stage: "Senior years",
    title: "Serving the wider community",
    body: "Older pupils step into prefect, council and captain roles, mentoring the young and serving the school — leading visibly, humbly and well.",
  },
  {
    icon: GraduationCap,
    stage: "Beyond NGA",
    title: "Leaders for a new generation",
    body: "They leave us ready to serve their families, their nation and their world — servant leaders shaped by faith, excellence, innovation and service.",
  },
];

export default function StudentLeadershipPage() {
  return (
    <>
      <PageHero
        overline="Student Life · Leadership"
        title="Servant leaders for a new generation"
        description="At New Generation Academy, leadership is never about status — it is about service. We help pupils discover their voice, carry responsibility with humility and lead the way Christ led: by serving others first."
        image="/images/assets/asset13.jpg"
        imageAlt="New Generation Academy student leaders on campus"
        crumbs={[{ label: "Student Life", href: "/student-life" }]}
      />

      {/* Lead intro — student voice & servant leadership */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/assets/asset20.jpg"
                alt="NGA pupils leading and serving together"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="A voice that counts"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Overline>Why student leadership</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                Every child has a voice — and a part to play in the life of our
                school.
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                Student leadership at NGA gives pupils a genuine say in the
                community they belong to, and the chance to serve it. From the
                youngest classes to our senior years, learners are entrusted with
                responsibility, encouraged to speak up and shown that leading
                others begins with caring for them.
              </p>
              <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
                Grounded in faith, our leaders learn that the greatest among us
                is the one who serves. It is a quiet, daily discipleship — and it
                shapes character that lasts a lifetime.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Roles & structures grid */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Roles & structures"
            title="The many ways pupils lead"
            description="Leadership at NGA is not reserved for a few. Across the school, learners step into roles that stretch them, serve others and build a community we are all proud of."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {roles.map((role) => (
              <RevealChild key={role.title}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-7">
                  <span className="grid size-12 place-items-center rounded-xl bg-navy-100 text-navy-800">
                    <role.icon className="size-6" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-pretty text-muted-foreground">
                    {role.blurb}
                  </p>
                </div>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* How leadership is developed — alternating image + text */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="How we develop leaders"
            title="Trained, trusted and mentored"
            description="Good leaders are formed, not found. We invest in our pupils with training, real responsibility and faithful mentoring — every step of the way."
          />
          <div className="mt-16 flex flex-col gap-20 lg:gap-28">
            {development.map((item, i) => (
              <div
                key={item.title}
                className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
              >
                <Reveal
                  className={i % 2 === 1 ? "lg:order-2" : undefined}
                >
                  <ImagePlate
                    src={item.image}
                    alt={item.alt}
                    ratio="landscape"
                    className="rounded-2xl shadow-lg ring-1 ring-border"
                    label={item.label}
                  />
                </Reveal>
                <Reveal
                  delay={0.08}
                  className={i % 2 === 1 ? "lg:order-1" : undefined}
                >
                  <Overline>{item.overline}</Overline>
                  <h3 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.16] tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
                    {item.body}
                  </p>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Pathway of growing responsibility — muted band */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="A pathway of responsibility"
            title="Leadership grows with the learner"
            description="From the youngest classes to our senior years, responsibility is given gradually and held faithfully — a journey of growing trust and deepening service."
          />
          <Reveal
            stagger
            className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {pathway.map((step) => (
              <RevealChild
                key={step.stage}
                className="flex flex-col gap-3 border-t border-border-strong pt-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-gold-100 text-gold-700">
                  <step.icon className="size-5" />
                </span>
                <span className="mt-2 text-sm font-medium text-accent-strong">
                  {step.stage}
                </span>
                <h3 className="font-display text-xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-pretty text-muted-foreground">{step.body}</p>
              </RevealChild>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-14">
            <Button asChild variant="outline" size="lg" withArrow>
              <Link href="/student-life">Explore more of student life</Link>
            </Button>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Raise a child who leads by serving"
        description="Discover how a Christ-centred, Cambridge education at NGA in Rugando, Kigali forms character, confidence and a heart to serve — long before the final bell."
      />
    </>
  );
}
