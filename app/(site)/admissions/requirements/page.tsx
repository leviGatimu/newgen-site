import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  FileCheck2,
  IdCard,
  ClipboardCheck,
  Baby,
  GraduationCap,
  BookOpen,
  ScrollText,
  Camera,
  Syringe,
  HeartPulse,
  UserCheck,
  CheckCircle2,
  Info,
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
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Entry Requirements",
  description:
    "What you need to join New Generation Academy — the documents to prepare, stage-by-stage guidance, and how our age-appropriate assessment works. Exact requirements are confirmed by the admissions office.",
};

const documents = [
  {
    icon: FileText,
    title: "Completed application form",
    body: "Our admissions form, filled in and signed by a parent or guardian.",
  },
  {
    icon: Baby,
    title: "Child's birth certificate",
    body: "A clear copy confirming your child's full name and date of birth.",
  },
  {
    icon: ScrollText,
    title: "Recent school reports",
    body: "The latest report card or recent reports for applicants transferring from another school.",
  },
  {
    icon: FileCheck2,
    title: "Transfer or recommendation letter",
    body: "A transfer letter from the previous school, or a recommendation where applicable.",
  },
  {
    icon: Camera,
    title: "Passport-size photos",
    body: "Recent passport-size photographs of the child for our records.",
  },
  {
    icon: Syringe,
    title: "Immunisation / health record",
    body: "An up-to-date immunisation or health record for your child.",
  },
  {
    icon: IdCard,
    title: "Parent / guardian ID copy",
    body: "A copy of the national ID or passport of the parent or guardian.",
  },
];

const stages = [
  {
    icon: Baby,
    name: "Nursery & Early Years",
    body: "Our youngest learners join a play-based, Christ-centred foundation. Entry is guided mainly by age-appropriateness and readiness for a nurturing classroom setting.",
    readiness:
      "A gentle, play-led settling-in rather than a formal academic test.",
  },
  {
    icon: BookOpen,
    name: "Primary",
    body: "Cambridge Primary builds literacy, numeracy and a love of discovery. Placement considers your child's age and prior learning so they join the right year group.",
    readiness:
      "A friendly, age-appropriate readiness check in core areas such as literacy and numeracy.",
  },
  {
    icon: GraduationCap,
    name: "Lower Secondary",
    body: "Cambridge Lower Secondary broadens academic foundations across the curriculum. Recent reports help us understand each applicant's progress and strengths.",
    readiness:
      "An age-appropriate assessment across core subjects to confirm a suitable placement.",
  },
  {
    icon: GraduationCap,
    name: "Upper Secondary",
    body: "Our IGCSE pathway and STEM specialisation suit motivated learners ready to go further. Previous results and reports inform subject and pathway guidance.",
    readiness:
      "An assessment in core subjects, with conversation about subject choices and pathways.",
  },
];

export default function RequirementsPage() {
  return (
    <>
      <PageHero
        overline="Admissions"
        title="Entry requirements"
        description="Everything you need to join New Generation Academy — the documents to prepare and what to expect, stage by stage. The exact requirements are always confirmed by our admissions office."
        image="/images/assets/asset9.jpg"
        imageAlt="New Generation Academy students in a coding class"
        crumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Requirements", href: "/admissions/requirements" },
        ]}
      />

      {/* Intro */}
      <Section tone="default">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Overline>What you&rsquo;ll need to join</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.14] tracking-tight text-foreground md:text-display-md">
                A warm welcome starts with a{" "}
                <span className="text-primary">simple checklist.</span>
              </h2>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                New Generation Academy is a Christ-centred Cambridge school in
                Rugando, Kigali, welcoming learners from Nursery through
                Secondary. Joining us is straightforward: gather a few key
                documents, complete our application form, and meet with our
                admissions team.
              </p>
              <p className="mt-5 text-pretty text-lg text-muted-foreground">
                The list below applies across our stages. Some details vary by
                year group, so think of this as a starting point — your child&rsquo;s
                exact requirements are confirmed in writing by the admissions
                office.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.6rem] border border-gold-500/40"
              />
              <ImagePlate
                src="/images/showcase/coding-lab-visit.jpg"
                alt="An NGA learner explaining his program at a computer"
                ratio="landscape"
                className="rounded-[1.6rem] shadow-lg ring-1 ring-border"
                label="Learning at NGA"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Documents you'll need */}
      <Section tone="muted">
        <Container>
          <SectionHeader
            overline="Documents you'll need"
            title="Your admissions checklist"
            description="Prepare these ahead of time and your application will move quickly. Copies are fine unless the office asks to see an original."
          />

          <Reveal
            stagger
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {documents.map((item) => (
              <RevealChild
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-7"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400">
                  <item.icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </RevealChild>
            ))}
          </Reveal>

          <Reveal className="mt-8 flex items-start gap-2 text-sm text-muted-foreground">
            <Info
              className="mt-0.5 size-4 shrink-0 text-accent-strong"
              aria-hidden
            />
            <p>
              This checklist is a general guide. Requirements can vary by stage
              and circumstance, so the admissions office will confirm exactly
              what your child needs.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* By stage */}
      <Section tone="default">
        <Container>
          <SectionHeader
            overline="By stage"
            title="Guidance for every year group"
            description="From our youngest learners to upper secondary, entry is guided by age-appropriateness and readiness rather than fixed cut-offs. Here's what to expect at each stage."
          />

          <Reveal stagger className="mt-16 grid gap-6 md:grid-cols-2">
            {stages.map((stage) => (
              <RevealChild
                key={stage.name}
                className="flex flex-col rounded-2xl border border-border bg-card p-8"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-gold-400">
                  <stage.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                  {stage.name}
                </h3>
                <p className="mt-3 text-pretty text-muted-foreground">
                  {stage.body}
                </p>
                <div className="mt-5 flex items-start gap-2.5 border-t border-border pt-5">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-accent-strong"
                    aria-hidden
                  />
                  <p className="text-sm text-pretty text-foreground">
                    {stage.readiness}
                  </p>
                </div>
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Assessment */}
      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal delay={0.08} className="order-last lg:order-first">
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-10">
                <ul className="flex flex-col gap-7">
                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400">
                      <ClipboardCheck className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        Age-appropriate assessment
                      </h3>
                      <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
                        Applicants may complete a friendly assessment matched to
                        their stage, helping us place them in the right year
                        group.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400">
                      <UserCheck className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        Family interview
                      </h3>
                      <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
                        A relaxed conversation with the family so we can get to
                        know your child and answer your questions.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400">
                      <HeartPulse className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        A supportive welcome
                      </h3>
                      <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
                        Our goal is to understand each learner and set them up to
                        thrive — never to catch anyone out.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <Overline>Assessment</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground md:text-display-md">
                A friendly look at{" "}
                <span className="text-primary">readiness.</span>
              </h2>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                As part of admission, applicants may complete an age-appropriate
                assessment along with a short family interview. These are
                illustrative of our process and help us understand each
                learner&rsquo;s strengths so they join the right stage and settle
                in well.
              </p>
              <p className="mt-5 text-pretty text-lg text-muted-foreground">
                The format is matched to your child&rsquo;s age — from a gentle,
                play-based settling-in for our youngest learners to a short
                written assessment in core subjects for older students. The
                admissions office will let you know what to expect.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Next steps — Apply / Visit */}
      <Section tone="default">
        <Container>
          <SectionHeader
            align="center"
            overline="Next steps"
            title="Ready when you are"
            description="Have your checklist together? Start your application, or come and see our Rugando campus for yourself."
          />

          <Reveal stagger className="mt-16 grid gap-6 md:grid-cols-2">
            <RevealChild className="flex flex-col rounded-2xl border border-border bg-card p-8 sm:p-10">
              <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-gold-400">
                <FileCheck2 className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                Apply to NGA
              </h3>
              <p className="mt-3 flex-1 text-pretty text-muted-foreground">
                Complete the application form and submit your documents. Our
                admissions team will guide you through every step.
              </p>
              <div className="mt-7">
                <Button asChild variant="primary" size="lg" withArrow>
                  <Link href="/admissions/apply">Start your application</Link>
                </Button>
              </div>
            </RevealChild>

            <RevealChild className="flex flex-col rounded-2xl border border-border bg-card p-8 sm:p-10">
              <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-gold-400">
                <Sparkles className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                Visit the campus
              </h3>
              <p className="mt-3 flex-1 text-pretty text-muted-foreground">
                Meet our staff, see the classrooms and Innovation Hub, and
                picture your child as part of the New Generation community.
              </p>
              <div className="mt-7">
                <Button asChild variant="outline" size="lg" withArrow>
                  <Link href="/admissions/visit">Book a campus visit</Link>
                </Button>
              </div>
            </RevealChild>
          </Reveal>

          <Reveal className="mx-auto mt-10 flex max-w-3xl items-start gap-2 text-sm text-muted-foreground">
            <Info
              className="mt-0.5 size-4 shrink-0 text-accent-strong"
              aria-hidden
            />
            <p>
              Exact entry requirements, documents and assessment details are
              confirmed by the admissions office and may vary by stage and
              academic year.
            </p>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        overline="Admissions open · 2026"
        title="Let's get your child started"
        description="Gather your documents, reach out to our admissions team, and take the first step towards a New Generation education in Rugando, Kigali."
      />
    </>
  );
}
