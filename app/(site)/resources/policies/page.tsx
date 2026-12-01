import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  ShieldCheck,
  FileText,
  BookOpen,
  Scale,
  Lock,
  HeartHandshake,
  HeartPulse,
  AlertTriangle,
  Users,
  GraduationCap,
  Accessibility,
  Megaphone,
  Eye,
  ClipboardList,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "School Policies",
  description:
    "The policy areas New Generation Academy maintains — from safeguarding and pastoral care to admissions, data protection and conduct. Clear commitments that keep every child safe, supported and known.",
};

type Policy = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type PolicyGroup = {
  overline: string;
  title: string;
  description: string;
  items: Policy[];
};

const groups: PolicyGroup[] = [
  {
    overline: "Safeguarding & wellbeing",
    title: "Keeping every child safe and well",
    description:
      "The safety and wellbeing of every child comes before all else. These commitments shape how we protect, care for and look after the children entrusted to us.",
    items: [
      {
        icon: ShieldCheck,
        title: "Child Protection & Safeguarding",
        description:
          "How we recognise, respond to and report concerns to keep every child safe at NGA.",
      },
      {
        icon: HeartHandshake,
        title: "Anti-Bullying",
        description:
          "Our shared commitment to a kind, respectful community where bullying has no place.",
      },
      {
        icon: AlertTriangle,
        title: "Health & Safety",
        description:
          "Keeping our campus, classrooms and activities safe for pupils, staff and visitors.",
      },
      {
        icon: HeartPulse,
        title: "First Aid & Medical",
        description:
          "How we care for children who are unwell or injured, and how we manage medical needs.",
      },
      {
        icon: Users,
        title: "Pastoral Care",
        description:
          "The structures of support that help every child feel known, valued and encouraged.",
      },
    ],
  },
  {
    overline: "Conduct & community",
    title: "Living well together",
    description:
      "A Christ-centred community is built on respect, honesty and grace. These policies set out the expectations that help our school flourish.",
    items: [
      {
        icon: Scale,
        title: "Behaviour & Discipline",
        description:
          "Clear, fair expectations that nurture self-discipline, responsibility and good character.",
      },
      {
        icon: Shield,
        title: "Uniform & Appearance",
        description:
          "How we present ourselves with pride, simplicity and a sense of belonging.",
      },
      {
        icon: ClipboardList,
        title: "Attendance",
        description:
          "Why regular attendance matters and how we work with families to support it.",
      },
      {
        icon: BookOpen,
        title: "Code of Conduct",
        description:
          "The values and standards of conduct we ask of every member of our community.",
      },
    ],
  },
  {
    overline: "Learning & admissions",
    title: "How children join and grow",
    description:
      "From a family's first enquiry to a child's daily learning, these policies guide how we welcome, teach and stretch every pupil from Nursery through to Secondary.",
    items: [
      {
        icon: GraduationCap,
        title: "Admissions Policy",
        description:
          "How places are offered and the principles that guide a fair, welcoming process.",
      },
      {
        icon: FileText,
        title: "Assessment",
        description:
          "How we measure progress and feed it back so every child knows their next step.",
      },
      {
        icon: Accessibility,
        title: "SEN & Inclusion",
        description:
          "How we identify additional needs and ensure every learner can take part and thrive.",
      },
      {
        icon: BookOpen,
        title: "Homework",
        description:
          "How independent learning is set so it deepens understanding without overwhelming.",
      },
    ],
  },
  {
    overline: "Governance & privacy",
    title: "Trust, fairness and transparency",
    description:
      "Good governance protects the people we serve. These policies set out how we handle concerns, data and fairness with openness and care.",
    items: [
      {
        icon: Megaphone,
        title: "Complaints Procedure",
        description:
          "How to raise a concern and how we listen, investigate and respond with fairness.",
      },
      {
        icon: Lock,
        title: "Data Protection & Privacy",
        description:
          "How we collect, use and safeguard the personal information of pupils and families.",
      },
      {
        icon: Eye,
        title: "ICT / Acceptable Use",
        description:
          "How technology is used safely and responsibly across our learning community.",
      },
      {
        icon: Scale,
        title: "Equal Opportunities",
        description:
          "Our commitment to dignity, fairness and respect for every member of NGA.",
      },
    ],
  },
];

export default function PoliciesPage() {
  return (
    <>
      <PageHero
        overline="Resources · Policies"
        title="Our commitments, in writing"
        description="We believe families deserve clarity about how their children are taught, supported and kept safe. These are the policy areas we maintain — written down, lived out and open to question."
        image="/images/auditorium.jpg"
        imageAlt="The auditorium at New Generation Academy"
        crumbs={[
          { label: "Resources", href: "/resources" },
          { label: "Policies", href: "/resources/policies" },
        ]}
      />

      {/* Lead intro */}
      <Section tone="default" space="md">
        <Container width="narrow">
          <Reveal>
            <Overline className="mb-5">Why our policies matter</Overline>
            <h2 className="text-balance font-display text-display-sm font-bold leading-[1.08] tracking-tight text-foreground md:text-display-md">
              Clear policies are a quiet act of care
            </h2>
            <div className="mt-6 flex flex-col gap-5 text-lg text-pretty text-muted-foreground">
              <p>
                Behind every good school sits a set of clear, considered
                commitments. They protect children, guide our staff and give
                families the confidence to entrust us with what matters most.
              </p>
              <p>
                At New Generation Academy our policies flow from a single
                conviction: that every child is made in the image of God and
                deserves to be safe, known and helped to flourish. Safeguarding
                and the wellbeing of each pupil are not boxes we tick — they are
                genuine priorities woven through the life of the school.
              </p>
              <p>
                The areas below describe the policies we maintain across the
                school, from Nursery through to Secondary. If you would like to
                read a specific policy in full, please get in touch and we will
                gladly share it with you.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Grouped policy lists */}
      {groups.map((group, gi) => (
        <Section
          key={group.title}
          tone={gi % 2 === 0 ? "muted" : "default"}
          space="md"
        >
          <Container>
            <SectionHeader
              overline={group.overline}
              title={group.title}
              description={group.description}
            />

            <Reveal
              stagger
              className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <RevealChild
                    key={item.title}
                    className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-border-strong"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl bg-gold-100 text-gold-700">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-pretty text-sm text-muted-foreground">
                      {item.description}
                    </p>
                    <div className="mt-6 pt-2">
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        withArrow
                      >
                        <Link href="#">Read policy</Link>
                      </Button>
                    </div>
                  </RevealChild>
                );
              })}
            </Reveal>
          </Container>
        </Section>
      ))}

      {/* Review & questions band */}
      <Section tone="primary" space="md">
        <Container width="narrow">
          <Reveal className="flex flex-col items-center text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-gold-400">
              <ClipboardList className="size-7" aria-hidden />
            </span>
            <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.08] tracking-tight text-primary-foreground">
              Reviewed regularly, written to be read
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-lg text-primary-foreground/80">
              Our policies are reviewed on a regular cycle so they stay current,
              faithful to our ethos and aligned with good practice. If anything
              here raises a question — or you would like a policy in full — our
              team would be glad to help.
            </p>
            <div className="mt-8">
              <Button asChild variant="accent" size="lg" withArrow>
                <Link href="/contact">
                  Ask us a question
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Come and see NGA for yourself"
        description="The best way to understand how we care for children is to visit. Start a conversation with our admissions team and arrange a time to come and see us."
      />
    </>
  );
}
