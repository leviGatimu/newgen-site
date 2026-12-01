import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ChevronRight,
  Plus,
  Briefcase,
  Hammer,
  BadgeCheck,
  ArrowDown,
} from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { Overline } from "@/components/brand/overline";
import { NewsCard } from "@/components/brand/news-card";
import { LogoMarquee } from "@/components/brand/logo-marquee";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getPartnerLogos, getPress } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Coding Academy",
  description:
    "NGA Coding Academy: the first private school in Rwanda authorised to teach Software Programming & Embedded Systems — the specialised trade programme previously offered only at Rwanda Coding Academy. For students who have completed Senior 3.",
};

/*
 * Sources (checked Nov 2026):
 * - Technext24, 7 Oct 2025; TOP Africa News, 27 Feb 2026 — founder quotes,
 *   "previously only available at RCA", entry subjects, lab equipment,
 *   industry-experienced instructors, drone work.
 * - TechInAfrica, 14 Oct 2025; WeAreTech Africa, 9 Oct 2025 — Senior 3 entry,
 *   13 October launch, HEC equivalence certificate.
 * - MINEDUC, 22 Feb 2019 — Rwanda Coding Academy: opened Feb 2019 with 60
 *   students, top STEM O-Level achievers, three-year programme.
 * - RTB eLearning — the SPE trade at Levels 3, 4 and 5; RCA course archive —
 *   embedded hardware design and embedded C units.
 * - nga.ac.rw/coding-academy — strand names and one-line blurbs.
 * - content/announcements.ts — 50 seats, 2026–2027 intake.
 * Not published anywhere: fees and an exact module list. Do not invent them.
 */

const facts = [
  { value: "Senior 4–6", label: "a three-year programme after O-Level" },
  { value: "RTB Levels 3–5", label: "the national SPE trade" },
  { value: "HEC", label: "equivalence certificate" },
  { value: "50 seats", label: "2026–2027 intake" },
];

const timeline = [
  {
    year: "2019",
    title: "Rwanda Coding Academy opens",
    body: "The government opens RCA with 60 students, chosen from the top STEM achievers in the O-Level national exams.",
  },
  {
    year: "2025",
    title: "NGA is authorised to teach it",
    body: "On 13 October, NGA becomes the first private school allowed to run the Software Programming & Embedded Systems programme.",
  },
  {
    year: "2026",
    title: "The 2026–2027 intake",
    body: "50 seats are open to students who have finished Senior 3 with strong results.",
  },
];

const strands = [
  {
    number: "01",
    title: "Software Development Foundations",
    blurb: "Students build strong programming and problem-solving skills.",
    covers: [
      "Programming fundamentals and problem-solving",
      "Writing, testing and debugging real programs",
      "Designing graphical user interfaces",
      "Software built as a team, from idea to working product",
    ],
    photo: {
      src: "/images/showcase/coding-lab-visit.jpg",
      alt: "An NGA student at a computer explaining his program to visiting guests",
      focus: "object-[50%_70%]",
    },
  },
  {
    number: "02",
    title: "Embedded Systems & IoT",
    blurb: "Learners gain hands-on experience working with microcontrollers.",
    covers: [
      "Electronic components and circuit testing",
      "C programming for microcontrollers",
      "Sensors, motors and actuators",
      "Connected devices that share data (IoT)",
    ],
    photo: {
      src: "/images/showcase/smart-city-model.jpg",
      alt: "An NGA student presenting a smart-city model to visitors",
      focus: "object-[50%_45%]",
    },
  },
  {
    number: "03",
    title: "Robotics & Intelligent Automation",
    blurb: "The program blends mechanical, electronic, and programming skills.",
    covers: [
      "Mechanisms, chassis and motion",
      "Robots that sense, decide and act",
      "Drone simulation and flight",
      "Integrating software and hardware into one machine",
    ],
    photo: {
      src: "/images/showcase/robot-rover.jpg",
      alt: "A small four-wheeled robot rover with an exposed circuit board",
      focus: "object-[50%_88%]",
    },
  },
];

const lab = [
  {
    title: "Robotics laboratory",
    body: "A dedicated robotics lab, valued at 100 million Rwandan francs.",
    src: "/images/showcase/robotics-lab-tour.jpg",
    alt: "Guests touring the NGA robotics lab while students demonstrate a humanoid robot",
    span: "lg:col-span-2 lg:row-span-2",
    focus: "object-[50%_40%]",
  },
  {
    title: "Pick-and-place machine",
    body: "Industry equipment that places components onto circuit boards.",
    src: "/images/lab-small.jpg",
    alt: "NGA students at the pick-and-place machine in the lab",
    span: "lg:col-span-2",
    focus: "object-[50%_40%]",
  },
  {
    title: "3D printers",
    body: "From design file to physical part.",
    src: "/images/showcase/3d-printing-team.jpg",
    alt: "Two NGA students beside 3D printers and the parts they printed",
    span: "",
    focus: "object-[50%_45%]",
  },
  {
    title: "Laser engraving & cutting",
    body: "Precision cutting and engraving, in-house.",
    src: "/images/showcase/engraved-portrait.jpg",
    alt: "A student presenting a laser-engraved portrait made in the lab",
    span: "",
    focus: "object-[75%_75%]",
  },
];

const teaching = [
  {
    icon: Briefcase,
    title: "Taught by industry",
    body: "Instructors bring real-world industry experience into the classroom, so students learn how the work is actually done.",
  },
  {
    icon: Hammer,
    title: "Project-based",
    body: "Hands-on projects from the first term. Students learn a concept, then build it, test it on real hardware and fix what breaks.",
  },
  {
    icon: BadgeCheck,
    title: "Competency-based",
    body: "Progress is measured by what a student can demonstrably do, and their work is shown to teachers, peers and visitors.",
  },
];

const requirements = [
  "Completed Senior 3 (O-Level), or the equivalent on an international curriculum",
  "Strong results in the national exams, especially Mathematics, Physics and English",
  "Genuine curiosity about how technology works, and the persistence to keep going when it doesn't",
];

const steps = [
  { title: "Enquire", body: "Contact admissions about the Coding Academy." },
  { title: "Visit the lab", body: "See the equipment and meet the instructors." },
  { title: "Apply", body: "Submit the form with O-Level results and reports." },
  { title: "Assessment & offer", body: "An assessment and interview, then a seat offer." },
];

const faqs = [
  {
    q: "Is this the same programme as Rwanda Coding Academy?",
    a: "Yes. It is the Software Programming & Embedded Systems programme that was previously available only at Rwanda Coding Academy. NGA is the first private school authorised to offer it, and adds a robotics strand on top.",
  },
  {
    q: "Who can apply?",
    a: "Students who have completed Senior 3 (O-Level) with strong results — Mathematics, Physics and English matter most. Students coming from international curricula are welcome too.",
  },
  {
    q: "Is the qualification recognised?",
    a: "Yes. The programme is backed by an equivalence certificate from the Higher Education Council (HEC), and follows the national Software Programming & Embedded Systems trade.",
  },
  {
    q: "How long is the programme?",
    a: "Three years, from Senior 4 to Senior 6. Like RCA, it is a full upper-secondary programme, not an after-school course.",
  },
  {
    q: "Do I need to know how to code already?",
    a: "No prior coding is required. Strong Mathematics and Physics, and real curiosity, matter more than previous experience.",
  },
  {
    q: "How much does it cost?",
    a: "Fees are shared directly by the admissions team, so families always receive current figures. Get in touch and they will send full details.",
  },
];

export default async function CodingAcademyPage() {
  const [news, partnerLogos] = await Promise.all([getPress(3), getPartnerLogos()]);
  return (
    <>
      {/* 1 — Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 pb-16 pt-28 text-white lg:pb-24 lg:pt-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-1/3 -z-10 size-[40rem] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.45), transparent 65%)" }}
        />
        <Container width="wide">
          <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-1.5 text-xs text-white/55">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="size-3" aria-hidden />
            <Link href="/academics" className="hover:text-white">Academics</Link>
            <ChevronRight className="size-3" aria-hidden />
            <span className="text-white/85">Coding Academy</span>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <Overline className="text-gold-400">NGA Coding Academy</Overline>
              <h1 className="mt-6 text-balance font-display text-display-lg font-extrabold leading-[1.02] tracking-tight">
                Write the code.{" "}
                <span className="text-gold-400">Build the machine.</span>
              </h1>
              <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-white/80">
                Software Programming &amp; Embedded Systems — the specialised
                trade programme once offered only at Rwanda Coding Academy — is
                now taught at NGA. We are the first private school in Rwanda
                authorised to run it.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="accent" size="lg" withArrow>
                  <Link href="/admissions/apply?programme=coding#apply-online">Apply for 2026–27</Link>
                </Button>
                <Button asChild variant="onDark" size="lg">
                  <a href="#entry">
                    Entry requirements
                    <ArrowDown className="size-4" aria-hidden />
                  </a>
                </Button>
              </div>
            </div>

            {/* Photo collage — portrait shots, staggered */}
            <div className="relative mx-auto grid w-full max-w-xl grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-white/10">
                <Image
                  src="/images/showcase/drone-team.jpg"
                  alt="NGA Coding Academy students presenting their drone project"
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 300px"
                  className="object-cover"
                />
              </div>
              <div className="mt-12 flex flex-col gap-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-white/10">
                  <Image
                    src="/images/showcase/3d-printing-talk.jpg"
                    alt="An NGA student presenting beside the lab's 3D printers"
                    fill
                    priority
                    sizes="(max-width: 1024px) 50vw, 300px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 left-6 rounded-xl border border-white/10 bg-navy-900/95 px-5 py-4 shadow-xl sm:left-10">
                <p className="font-display text-lg font-bold text-gold-400">First in Rwanda</p>
                <p className="text-xs text-white/65">private school authorised to teach SPE</p>
              </div>
            </div>
          </div>

          <dl className="mt-20 grid grid-cols-2 border-t border-white/12 pt-8 lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.value}
                className={`py-3 pr-4 ${i > 0 ? "lg:border-l lg:border-white/12 lg:pl-8" : ""} ${i % 2 === 1 ? "border-l border-white/12 pl-5 lg:pl-8" : ""}`}
              >
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-2xl font-bold text-white sm:text-3xl">{f.value}</dd>
                <dd className="mt-1 text-sm text-white/55">{f.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 2 — The story */}
      <Section tone="default" space="md">
        <Container width="wide">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
            <Reveal>
              <Overline>Why it matters</Overline>
              <blockquote className="mt-8">
                <p className="text-balance font-display text-3xl font-semibold leading-[1.2] text-foreground sm:text-4xl">
                  &ldquo;This program was previously only available at RCA. Due
                  to limited slots and high demand, many gifted students missed
                  out.&rdquo;
                </p>
                <footer className="mt-8 flex items-center gap-4">
                  <Image
                    src="/images/founder.webp"
                    alt=""
                    width={56}
                    height={56}
                    className="size-14 rounded-full object-cover ring-2 ring-gold-400/60"
                  />
                  <div>
                    <p className="font-display font-semibold text-foreground">Jean-Claude Tuyisenge</p>
                    <p className="text-sm text-muted-foreground">Founder &amp; Managing Director, NGA</p>
                  </div>
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-lead text-pretty text-muted-foreground">
                Rwanda Coding Academy was created to train the software and
                embedded engineers the country needs. It only has room for a few
                students, though. NGA now offers a second door into the same
                programme.
              </p>
              <ol className="mt-10 flex flex-col">
                {timeline.map((t) => (
                  <li
                    key={t.year}
                    className="grid grid-cols-[4.5rem_1fr] gap-x-6 border-t border-border py-6 last:border-b"
                  >
                    <span className="font-display text-2xl font-bold text-accent-strong">{t.year}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">{t.title}</h3>
                      <p className="mt-1.5 text-pretty text-sm text-muted-foreground">{t.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 3 — What you learn */}
      <Section tone="muted" space="md" id="curriculum" className="scroll-mt-24">
        <Container width="wide">
          <SectionHeader
            overline="What students learn"
            title="Three strands. One engineer."
            description="The national Software Programming & Embedded Systems trade, plus NGA's own robotics strand. Students learn them together, so a graduate can design the software, the circuit and the machine."
          />

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {strands.map((s, i) => (
              <Reveal
                key={s.number}
                delay={i * 0.06}
                as="article"
                className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.photo.src}
                    alt={s.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className={`object-cover ${s.photo.focus}`}
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-navy-950/85 px-3 py-1 font-mono text-xs text-gold-400">
                    Strand {s.number}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">{s.title}</h3>
                  <p className="mt-3 text-pretty text-muted-foreground">{s.blurb}</p>
                  <ul className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
                    {s.covers.map((c) => (
                      <li key={c} className="flex items-start gap-3 text-sm text-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent-strong" aria-hidden />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4 — The lab */}
      <Section tone="deep" space="md" className="grain overflow-hidden">
        <Container width="wide" className="relative">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <Reveal>
              <Overline className="text-gold-400">The lab</Overline>
              <h2 className="mt-6 text-balance font-display text-display-md font-bold leading-[1.05] tracking-tight text-white">
                Industry equipment, from the first term
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-pretty text-lead text-white/70">
                Students learn on the same kinds of machines used to make real
                products: circuit-board assembly, 3D printing, laser cutting and
                drones.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid auto-rows-[16rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lab.map((l) => (
              <Reveal
                key={l.title}
                className={`group relative overflow-hidden rounded-2xl ring-1 ring-white/10 ${l.span}`}
              >
                <Image
                  src={l.src}
                  alt={l.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  className={`object-cover ${l.focus} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-lg font-bold text-white">{l.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{l.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Drones */}
          <Reveal className="mt-4 grid overflow-hidden rounded-2xl bg-white/[0.04] ring-1 ring-white/10 md:grid-cols-[0.8fr_1.2fr]">
            <div className="relative min-h-[16rem]">
              <Image
                src="/images/showcase/drone-flight.jpg"
                alt="A drone hovering in the NGA lab during a demonstration"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-[50%_45%]"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <span className="overline text-gold-400">Drone simulation &amp; flight</span>
              <h3 className="mt-4 text-balance font-display text-2xl font-bold text-white sm:text-3xl">
                A school that flies real missions
              </h3>
              <ul className="mt-6 flex flex-col gap-3 text-pretty text-white/75">
                <li className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-gold-400" />
                  NGA has trained University of Rwanda staff and students in
                  drone operations.
                </li>
                <li className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-gold-400" />
                  It is helping the Ministry of Sports map around 4,000 sports
                  facilities by drone.
                </li>
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 5 — How it's taught */}
      <Section tone="default" space="md">
        <Container width="wide">
          <SectionHeader overline="How it's taught" title="Learn it. Build it. Prove it." />
          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {teaching.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.06} className="border-t-2 border-primary pt-7">
                <t.icon className="size-6 text-accent-strong" aria-hidden />
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">{t.title}</h3>
                <p className="mt-3 text-pretty text-muted-foreground">{t.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6 — Entry & applying */}
      <Section tone="muted" space="md" id="entry" className="scroll-mt-24">
        <Container width="wide">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-3xl bg-card p-8 ring-1 ring-border sm:p-12">
              <Overline>Entry requirements</Overline>
              <h2 className="mt-6 text-balance text-display-sm text-foreground">
                Who the academy is for
              </h2>
              <ul className="mt-8 flex flex-col gap-5">
                {requirements.map((r) => (
                  <li key={r} className="flex items-start gap-4">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-700">
                      <Check className="size-3.5" aria-hidden />
                    </span>
                    <span className="text-pretty text-foreground">{r}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
                Students from the national curriculum and from international
                programmes are both welcome.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col rounded-3xl bg-navy-950 p-8 text-white sm:p-12">
              <Overline className="text-gold-400">How to apply</Overline>
              <h2 className="mt-6 text-balance font-display text-display-sm font-bold">
                50 seats for 2026–2027
              </h2>
              <ol className="mt-8 flex flex-1 flex-col gap-5">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex items-start gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold-400/50 font-mono text-sm text-gold-400">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-display font-semibold">{s.title}</p>
                      <p className="text-sm text-white/65">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="accent" size="lg" withArrow>
                  <Link href="/admissions/apply?programme=coding#apply-online">Start your application</Link>
                </Button>
                <Button asChild variant="onDark" size="lg">
                  <Link href="/admissions/visit">Book a lab visit</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 7 — FAQ */}
      <Section tone="default" space="md">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <Overline>Questions</Overline>
              <h2 className="mt-6 text-balance text-display-sm text-foreground md:text-display-md">
                What families ask us
              </h2>
              <Button asChild variant="outline" withArrow className="mt-8">
                <Link href="/contact">Ask admissions</Link>
              </Button>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col divide-y divide-border border-y border-border">
              {faqs.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="size-5 shrink-0 text-accent-strong transition-transform duration-300 group-open:rotate-45" aria-hidden />
                  </summary>
                  <p className="-mt-1 pb-6 pr-10 text-pretty text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 8 — Press */}
      <Section tone="muted" space="md">
        <Container width="wide">
          <SectionHeader
            overline="In the news"
            title="The academy in the national press"
            aside={
              <Button asChild variant="outline" withArrow>
                <Link href="/news/press">All press</Link>
              </Button>
            }
          />
          <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {news.map((item) => (
              <RevealChild key={item.title}>
                <NewsCard item={item} />
              </RevealChild>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* 9 — Partners */}
      <Section tone="default" space="sm">
        <Container width="wide">
          <p className="text-center overline text-muted-foreground">
            Working alongside Rwanda Coding Academy, Rwanda TVET Board and our partners
          </p>
          <div className="mt-10">
            <LogoMarquee logos={partnerLogos} />
          </div>
        </Container>
      </Section>

      <CTASection
        overline="2026–2027 intake · 50 seats"
        title="Write the code. Build the machine."
        description="Places are limited. Apply now, or come and see the lab for yourself before you decide."
        primary={{ label: "Apply now", href: "/admissions/apply?programme=coding#apply-online" }}
        secondary={{ label: "Book a lab visit", href: "/admissions/visit" }}
      />
    </>
  );
}
