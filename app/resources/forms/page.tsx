import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  ClipboardList,
  ClipboardCheck,
  FilePlus,
  FileDown,
  PenLine,
  UserPlus,
  HeartPulse,
  Plane,
  Bus,
  CalendarCheck,
  Shield,
  Stethoscope,
  BookOpen,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Forms · Resources | New Generation Academy",
  description:
    "Every form a New Generation Academy family or student might need — admissions, day-to-day permissions, health and activities — gathered in one calm, simple place.",
};

type FormItem = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
  action?: string;
};

type FormGroup = {
  overline: string;
  title: string;
  description: string;
  items: FormItem[];
};

const groups: FormGroup[] = [
  {
    overline: "Joining NGA",
    title: "Admissions forms",
    description:
      "The first steps of the journey. Whether you are applying for the first time or enrolling another child, start here.",
    items: [
      {
        icon: PenLine,
        title: "Application Form",
        description:
          "Begin your child's place at NGA — from Nursery through Secondary.",
        href: "/admissions/apply",
        action: "Open form",
      },
      {
        icon: ClipboardList,
        title: "Registration Form",
        description:
          "Confirm a place once an offer has been made and complete enrolment details.",
        href: "#",
        action: "Download",
      },
      {
        icon: UserPlus,
        title: "Sibling Enrolment",
        description:
          "Adding a brother or sister to the NGA family — a shorter, streamlined form.",
        href: "#",
        action: "Download",
      },
    ],
  },
  {
    overline: "Day to day",
    title: "Student & parent forms",
    description:
      "The everyday paperwork that keeps each child safe, known and well cared for throughout the school year.",
    items: [
      {
        icon: CalendarCheck,
        title: "Leave of Absence",
        description:
          "Request approved time away from school for family or personal reasons.",
        href: "#",
        action: "Download",
      },
      {
        icon: HeartPulse,
        title: "Medical & Consent Form",
        description:
          "Share allergies, medication needs and the consents that help us care well.",
        href: "#",
        action: "Download",
      },
      {
        icon: Shield,
        title: "Emergency Contact Update",
        description:
          "Keep guardians and emergency numbers current so we can always reach you.",
        href: "#",
        action: "Download",
      },
      {
        icon: Plane,
        title: "Permission & Trip Consent",
        description:
          "Give consent for educational visits, excursions and off-site activities.",
        href: "#",
        action: "Download",
      },
      {
        icon: Bus,
        title: "Transport Request",
        description:
          "Apply for school transport or update an existing pick-up and drop-off route.",
        href: "#",
        action: "Download",
      },
    ],
  },
  {
    overline: "Beyond the classroom",
    title: "Activities forms",
    description:
      "Clubs, sport and music are part of how character grows at NGA. Sign up and take part with these.",
    items: [
      {
        icon: BookOpen,
        title: "Club & Society Sign-up",
        description:
          "Join a co-curricular club or student society for the term ahead.",
        href: "#",
        action: "Open form",
      },
      {
        icon: ClipboardCheck,
        title: "Sports Participation",
        description:
          "Register your child for school teams, fixtures and physical activities.",
        href: "#",
        action: "Download",
      },
      {
        icon: FilePlus,
        title: "Music Tuition Request",
        description:
          "Request individual or group lessons with our music department.",
        href: "#",
        action: "Open form",
      },
    ],
  },
];

const steps = [
  {
    icon: FileDown,
    title: "Download the form",
    description:
      "Choose the form you need above and save it to your device, or open it to fill in online.",
  },
  {
    icon: PenLine,
    title: "Complete the details",
    description:
      "Fill in every required field and add any signatures. Take your time — accuracy helps us help your child.",
  },
  {
    icon: FileText,
    title: "Return it to us",
    description:
      "Hand the completed form to the school office, or send it through the contact details on our contact page.",
  },
];

export default function FormsPage() {
  return (
    <>
      <PageHero
        overline="Resources · Forms"
        title="Forms, made simple"
        description="Every form an NGA family or student might need — gathered in one calm place, so you can spend less time searching and more time alongside your child."
        image="/images/auditorium.jpg"
        imageAlt="Students gathered in the New Generation Academy auditorium"
        crumbs={[{ label: "Resources", href: "/resources" }]}
      />

      {/* Lead intro */}
      <Section tone="default" space="md">
        <Container width="narrow">
          <Reveal>
            <Overline>Where to begin</Overline>
            <p className="mt-6 text-lead text-pretty text-muted-foreground">
              We know paperwork is rarely anyone&apos;s favourite part of school
              life. So we have brought every form into one tidy home — grouped by
              admissions, everyday student and parent needs, and the clubs and
              activities that bring each week to life. Find what you need, download
              it, and we will take care of the rest with a warm welcome at the office.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Grouped form lists — alternating tones */}
      {groups.map((group, index) => {
        const tone = index % 2 === 0 ? "muted" : "default";
        return (
          <Section key={group.title} tone={tone} space="lg">
            <Container>
              <SectionHeader
                overline={group.overline}
                title={group.title}
                description={group.description}
              />
              <Reveal
                stagger
                className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <RevealChild
                      key={item.title}
                      className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-border-strong"
                    >
                      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
                        <Icon className="size-6" />
                      </span>
                      <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 flex-1 text-pretty text-sm text-muted-foreground">
                        {item.description}
                      </p>
                      <div className="mt-6">
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          withArrow
                        >
                          <Link href={item.href}>{item.action ?? "Download"}</Link>
                        </Button>
                      </div>
                    </RevealChild>
                  );
                })}
              </Reveal>
            </Container>
          </Section>
        );
      })}

      {/* How to submit */}
      <Section tone="muted" space="lg">
        <Container>
          <SectionHeader
            align="center"
            overline="How to submit"
            title="Three simple steps"
            description="Every form follows the same gentle rhythm — so once you have done one, you have done them all."
          />
          <Reveal
            stagger
            className="mt-14 grid gap-6 md:grid-cols-3"
          >
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <RevealChild
                  key={step.title}
                  className="relative rounded-2xl border border-border bg-card p-8"
                >
                  <span className="font-display text-sm font-semibold text-accent-strong">
                    Step {i + 1}
                  </span>
                  <span className="mt-5 inline-flex size-12 items-center justify-center rounded-2xl bg-navy-100 text-navy-800">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-pretty text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </RevealChild>
              );
            })}
          </Reveal>
          <Reveal delay={0.1} className="mt-12 flex justify-center">
            <Button asChild variant="primary" size="md" withArrow>
              <Link href="/contact">Contact the school office</Link>
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* Reassurance band */}
      <Section tone="default" space="md">
        <Container width="narrow">
          <Reveal className="flex flex-col items-start gap-5 rounded-2xl border border-border bg-card p-8 sm:flex-row sm:items-center">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
              <Stethoscope className="size-6" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Need help with a form?
              </h3>
              <p className="mt-1 text-pretty text-sm text-muted-foreground">
                Our office team is always glad to walk a family through anything —
                medical details, transport, or a first application. No question is
                too small.{" "}
                <Link href="/contact" className="link-underline text-foreground">
                  Reach out and we will help.
                </Link>
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Ready to join the NGA family?"
        description="Begin your child's application today, or come and see our Christ-centred Cambridge community in Kigali for yourself."
      />
    </>
  );
}
