import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, HelpCircle, Mail } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { PageHero } from "@/components/brand/page-hero";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getSettings } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about New Generation Academy — our Cambridge curriculum, Christ-centred ethos, AI and coding programmes, applying, visiting and fees.",
};

type Faq = { q: string; a: string };
type FaqGroup = {
  overline: string;
  title: string;
  description: string;
  items: Faq[];
};


export default async function FaqsPage() {
  const settings = await getSettings();
  const groups: FaqGroup[] = [
    {
      overline: "About NGA",
      title: "About New Generation Academy",
      description:
        "Who we are, what we teach and what makes the NGA experience distinctive.",
      items: [
        {
          q: "What curriculum does NGA follow?",
          a: "NGA is a Cambridge international school. We follow the Cambridge curriculum, delivered in partnership with Cambridge International, and align our work with Rwandan education priorities through the Rwanda Education Board (REB).",
        },
        {
          q: "What year groups do you offer?",
          a: "We provide a continuous pathway from Nursery through Primary to Secondary — so children can grow with us from their earliest years all the way through their school career.",
        },
        {
          q: "Is NGA a Christ-centred school?",
          a: "Yes. NGA is a Christ-centred school. Faith and character sit at the heart of everything we do, joined with academic excellence and a genuine love of learning. Families from all backgrounds are warmly welcomed.",
        },
        {
          q: "What makes NGA different?",
          a: "We pair a world-class academic education with real, hands-on technology. NGA is recognised as Africa's first International Olympiad in Artificial Intelligence (IOAI) hub, and robotics, AI and coding run through school life rather than sitting on the side. We are proudly Rwandan and globally connected.",
        },
        {
          q: "Where are you located?",
          a: `Our campus is in Rugando, Kigali, Rwanda — at ${settings.address}. We would love to welcome you to see it in person.`,
        },
        {
          q: "Who does NGA partner with?",
          a: "We work alongside a strong network of partners including Cambridge International, the British Council, the Rwanda Education Board (REB), the Ministry of ICT & Innovation, GIZ and UNESCO — supporting both our academic standards and our technology programmes.",
        },
      ],
    },
    {
      overline: "Admissions & applying",
      title: "Admissions & applying",
      description:
        "How to join the NGA community — from your first enquiry to your child's first day.",
      items: [
        {
          q: "How do I apply?",
          a: "Applying starts with a conversation. Get in touch with our admissions team and we will guide you through each step — from your initial enquiry and a campus visit to completing your child's application and confirming a place.",
        },
        {
          q: "What documents are needed to apply?",
          a: "Requirements vary by year group and stage of entry, so the most reliable way to get an accurate, up-to-date checklist is to contact our admissions team. They will tell you exactly what to prepare for your child's application.",
        },
        {
          q: "Can we visit before applying?",
          a: "Absolutely — and we encourage it. A campus visit is the best way to get a feel for our community, meet our team and see our learning and technology spaces. Contact admissions to arrange a time that suits you.",
        },
        {
          q: "Do you offer scholarships?",
          a: "For details of any scholarship or financial-support opportunities and how to be considered, please speak with our admissions team. They can share what is currently available for your child's year group.",
        },
        {
          q: "How much are the fees?",
          a: "Our current fee schedule is available on request. Please contact our admissions team and we will share full, up-to-date fee information for the relevant year group.",
        },
        {
          q: "When can my child start?",
          a: "We welcome applications across all year groups, with places offered for the upcoming academic year. As availability changes through the year, contact admissions for the latest on openings in your child's stage.",
        },
      ],
    },
    {
      overline: "Innovation & daily life",
      title: "Innovation, technology & daily life",
      description:
        "Our coding academy, AI and robotics work, and what learning at NGA looks like day to day.",
      items: [
        {
          q: "Do you offer the Coding Academy?",
          a: "Yes. NGA is home to Rwanda's first private coding academy. Following O-Level, students can pursue specialised training in software programming and embedded systems — recognised as a trade — helping high-achieving learners build real, future-ready skills.",
        },
        {
          q: "What technology will my child learn?",
          a: "Robotics, AI and coding are woven throughout the school, not reserved for a select few. As Africa's first IOAI hub, NGA gives students genuine, hands-on experience with the tools and ideas shaping the future.",
        },
        {
          q: "Do students need prior coding experience?",
          a: "No. Our technology programmes are designed to meet learners where they are and grow with them. To understand the right entry point for your child, our admissions team is happy to talk through the options.",
        },
        {
          q: "What are the school hours and term dates?",
          a: "School hours and term dates can change from year to year. For the current timetable and academic calendar, please contact our team and we will share the most accurate, up-to-date details.",
        },
      ],
    },
  ];
  return (
    <>
      <PageHero
        overline="Admissions"
        title="Frequently asked questions"
        description="Everything you need to know about joining New Generation Academy — and where to turn when you'd like to know more."
        image="/images/assets/asset19.jpeg"
        imageAlt="Students at New Generation Academy"
        crumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "FAQs", href: "/admissions/faqs" },
        ]}
      />

      {groups.map((group, gi) => (
        <Section
          key={group.title}
          tone={gi % 2 === 0 ? "default" : "muted"}
          space="md"
        >
          <Container width="narrow">
            <SectionHeader
              overline={group.overline}
              title={group.title}
              description={group.description}
            />

            <Reveal stagger className="mt-12 flex flex-col gap-4">
              {group.items.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-border bg-card transition-colors hover:border-border-strong open:border-border-strong"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-lg font-semibold text-foreground">
                      {item.q}
                    </span>
                    <ChevronDown
                      aria-hidden
                      className="size-5 shrink-0 text-accent-strong transition-transform duration-300 group-open:rotate-180"
                    />
                  </summary>
                  <div className="px-6 pb-6 -mt-1">
                    <p className="text-pretty text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                </details>
              ))}
            </Reveal>
          </Container>
        </Section>
      ))}

      {/* Still have questions? */}
      <Section tone="primary" space="md">
        <Container width="narrow">
          <Reveal className="flex flex-col items-center text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-gold-400">
              <HelpCircle className="size-7" aria-hidden />
            </span>
            <h2 className="mt-6 text-balance font-display text-display-sm font-bold leading-[1.08] tracking-tight text-primary-foreground">
              Still have questions?
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-lg text-primary-foreground/80">
              We&rsquo;re always happy to help. Email our admissions team and
              we&rsquo;ll get back to you with the answers you need.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg">
                <a href={`mailto:${settings.email}`}>
                  <Mail className="size-4" aria-hidden />
                  {settings.email}
                </a>
              </Button>
              <Button asChild variant="onDark" size="lg" withArrow>
                <Link href="/contact">Contact us</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection
        title="Ready to take the next step?"
        description="Limited places remain across our year groups. Start a conversation with our admissions team today."
      />
    </>
  );
}
