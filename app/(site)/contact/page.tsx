import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ChevronRight,
  Clock,
  Code2,
  FileText,
  HelpCircle,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Wallet,
  Briefcase,
} from "lucide-react";
import { getSettings } from "@/lib/data/public";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { CopyButton } from "@/components/sections/contact/copy-button";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/layout/social-icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with New Generation Academy in Kigali — admissions enquiries, campus visits, the Coding Academy and general questions. We reply within two working days.",
};

const OFFICE_HOURS = "Monday – Friday, during school hours";

export default async function ContactPage() {
  const settings = await getSettings();
  const place = `New Generation Academy, ${settings.address}`;
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=15&output=embed`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`;

  const lines = [
    { icon: Phone, label: "Call us", value: settings.phone, href: `tel:${settings.phone.replace(/\s+/g, "")}`, copy: "phone number" },
    { icon: Mail, label: "Email us", value: settings.email, href: `mailto:${settings.email}`, copy: "email address" },
    { icon: MapPin, label: "Visit us", value: settings.address, href: "#find-us" },
  ];

  const routes = [
    settings.admissionsOpen
      ? { icon: FileText, title: "Apply online", body: "Start your child's application today.", href: "/admissions/apply#apply-online" }
      : { icon: FileText, title: "Admissions", body: "How entry works at each stage.", href: "/admissions" },
    { icon: CalendarCheck, title: "Book a campus visit", body: "Meet the team and see our classrooms and labs.", href: "/admissions/visit" },
    { icon: Wallet, title: "Fees & scholarships", body: "What's included and how to ask about support.", href: "/admissions/fees" },
    { icon: HelpCircle, title: "Common questions", body: "Curriculum, faith, technology and applying.", href: "/admissions/faqs" },
    { icon: Code2, title: "Coding Academy", body: "Software Programming & Embedded Systems, S4–S6.", href: "/codingacademy" },
    { icon: Briefcase, title: "Work with us", body: "Current vacancies at NGA.", href: "/about/careers" },
  ];

  const socials = [
    { Icon: InstagramIcon, href: settings.social.instagram, label: "Instagram" },
    { Icon: FacebookIcon, href: settings.social.facebook, label: "Facebook" },
    { Icon: LinkedinIcon, href: settings.social.linkedin, label: "LinkedIn" },
    { Icon: YoutubeIcon, href: settings.social.youtube, label: "YouTube" },
  ].filter((s) => Boolean(s.href));

  return (
    <>
      {/* ------------------------------------------------------------ hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-32 text-white lg:pb-28 lg:pt-40">
        <div
          aria-hidden
          className="absolute -right-40 -top-40 -z-10 size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.16),transparent)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />

        <Container>
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="min-w-0">
              <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-white/60">
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
                <ChevronRight className="size-3" aria-hidden />
                <span aria-current="page" className="text-white/80">Contact</span>
              </nav>
              <Overline className="text-gold-400">Contact NGA</Overline>
              <h1 className="mt-5 text-balance font-display text-display-lg font-extrabold leading-[1.02] tracking-tight">
                Start a <span className="text-gold-400">conversation</span>.
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg text-white/75">
                Admissions, a campus visit, the Coding Academy or something else entirely: a member of
                our team in Kigali reads every message and replies within two working days.
              </p>

              <ul className="mt-10 flex flex-col gap-3">
                {lines.map((l) => (
                  <li
                    key={l.label}
                    className="group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-400 text-navy-950">
                      <l.icon className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="overline text-white/50">{l.label}</p>
                      <a href={l.href} className="mt-0.5 block truncate font-medium text-white after:absolute after:inset-0 after:rounded-2xl">
                        {l.value}
                      </a>
                    </div>
                    {l.copy ? (
                      <CopyButton value={l.value} label={l.copy} />
                    ) : (
                      <ArrowRight className="mr-2 size-4 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:text-gold-400" aria-hidden />
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] ring-1 ring-white/10">
                <Image
                  src="/images/showcase/school-community.jpg"
                  alt="NGA students, staff and visitors together on the steps outside the coding lab"
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-navy-950 shadow-xl sm:-left-6">
                <span className="relative flex size-2.5" aria-hidden>
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-success" />
                </span>
                <div>
                  <p className="text-sm font-semibold">We reply within 2 working days</p>
                  <p className="text-xs text-navy-950/60">{OFFICE_HOURS}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------- form + routes */}
      <Section tone="default" space="md" id="message">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <Overline>Quick answers</Overline>
                <h2 className="mt-5 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground">
                  Looking for something specific?
                </h2>
                <p className="mt-4 max-w-md text-pretty text-muted-foreground">
                  These pages answer most questions straight away. If yours isn&rsquo;t there, send us a message.
                </p>
              </Reveal>
              <Reveal as="ul" stagger className="mt-8 flex flex-col divide-y divide-border border-y border-border">
                {routes.map((r) => (
                  <RevealChild as="li" key={r.title}>
                    <Link href={r.href} className="group flex items-center gap-4 py-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-navy-900 transition-colors group-hover:bg-navy-900 group-hover:text-gold-400 dark:text-gold-400">
                        <r.icon className="size-4.5" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-foreground">{r.title}</span>
                        <span className="block text-sm text-muted-foreground">{r.body}</span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden />
                    </Link>
                  </RevealChild>
                ))}
              </Reveal>
            </aside>

            <Reveal delay={0.08}>
              <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-sm sm:p-10">
                <h2 className="font-display text-2xl font-bold text-foreground">Send us a message</h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Choose a topic so it reaches the right person first time.
                </p>
                <div className="mt-8">
                  <ContactForm email={settings.email} phone={settings.phone} applicationsOpen={settings.admissionsOpen} />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* --------------------------------------------------------- map */}
      <Section tone="muted" space="sm" id="find-us" className="scroll-mt-20">
        <Container width="wide">
          <Reveal className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm">
            <iframe
              src={mapSrc}
              title={`Map showing ${place}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[22rem] w-full sm:h-[30rem]"
            />
            <div className="border-t border-border bg-card p-6 sm:p-8 lg:absolute lg:right-8 lg:top-8 lg:w-[22rem] lg:rounded-2xl lg:border lg:shadow-xl">
              <Overline>Find us</Overline>
              <p className="mt-4 font-display text-xl font-bold text-foreground">New Generation Academy</p>
              <p className="mt-1 text-muted-foreground">{settings.address}</p>
              <dl className="mt-5 flex flex-col gap-3 text-sm">
                <div className="flex items-start gap-3">
                  <dt><Clock className="mt-0.5 size-4 text-muted-foreground" aria-label="Office hours" /></dt>
                  <dd className="text-foreground">{OFFICE_HOURS}</dd>
                </div>
                <div className="flex items-start gap-3">
                  <dt><CalendarCheck className="mt-0.5 size-4 text-muted-foreground" aria-label="Visits" /></dt>
                  <dd className="text-foreground">
                    Visits by appointment —{" "}
                    <Link href="/admissions/visit" className="link-underline font-medium">book a time</Link>
                  </dd>
                </div>
              </dl>
              <a
                href={directionsHref}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-navy-900"
              >
                <Navigation className="size-4" aria-hidden />
                Get directions
                <span className="sr-only">(opens Google Maps)</span>
              </a>
              {socials.length > 0 && (
                <div className="mt-6 flex items-center gap-2 border-t border-border pt-5">
                  <p className="mr-2 text-xs font-medium text-muted-foreground">Follow NGA</p>
                  {socials.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noreferrer"
                      className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
