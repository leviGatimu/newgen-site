import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { PageHero } from "@/components/brand/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact/contact-form";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/layout/social-icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with New Generation Academy in Rugando, Kigali — for admissions enquiries, campus visits and general questions.",
};

const details = [
  { icon: MapPin, label: "Visit us", value: siteConfig.location.address },
  { icon: Phone, label: "Call us", value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone}` },
  { icon: Mail, label: "Email us", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
  { icon: Clock, label: "Office hours", value: "Monday – Friday, during school hours" },
];

const socials = [
  { Icon: InstagramIcon, href: siteConfig.social.instagram, label: "Instagram" },
  { Icon: FacebookIcon, href: siteConfig.social.facebook, label: "Facebook" },
  { Icon: LinkedinIcon, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { Icon: YoutubeIcon, href: siteConfig.social.youtube, label: "YouTube" },
];

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  "New Generation Academy, Rugando, Kigali, Rwanda",
)}&z=15&output=embed`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        overline="We'd love to hear from you"
        title="Get in touch"
        description="Whether you're exploring admissions, planning a visit, or simply curious about NGA — we're here to help."
        image="/images/auditorium.jpg"
        imageAlt="New Generation Academy community event"
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <Section tone="default">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            {/* Details */}
            <Reveal>
              <Overline>Reach us</Overline>
              <h2 className="mt-5 text-balance font-display text-display-sm font-bold leading-[1.12] tracking-tight text-foreground">
                Let&rsquo;s start a conversation
              </h2>
              <p className="mt-5 max-w-md text-pretty text-muted-foreground">
                Our team in Rugando, Kigali is happy to answer your questions and
                show you around campus.
              </p>

              <ul className="mt-10 flex flex-col gap-6">
                {details.map((d) => (
                  <li key={d.label} className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400">
                      <d.icon className="size-5" />
                    </span>
                    <div>
                      <p className="overline text-muted-foreground">{d.label}</p>
                      {d.href ? (
                        <a href={d.href} className="mt-1 block font-medium text-foreground link-underline">
                          {d.value}
                        </a>
                      ) : (
                        <p className="mt-1 font-medium text-foreground">{d.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <p className="overline mb-3 text-muted-foreground">Follow us</p>
                <div className="flex items-center gap-2">
                  {socials.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noreferrer"
                      className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-9">
                <h3 className="font-display text-xl font-bold text-foreground">
                  Send us a message
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  We typically reply within two working days.
                </p>
                <div className="mt-7">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Map */}
      <Section tone="muted" space="sm">
        <Container width="wide">
          <Reveal className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <iframe
              src={mapSrc}
              title="Map to New Generation Academy"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[26rem] w-full"
            />
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
