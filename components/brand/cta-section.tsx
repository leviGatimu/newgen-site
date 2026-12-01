import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getSettings } from "@/lib/data/public";
import { Section, Container } from "./section";
import { Reveal } from "@/components/motion/reveal";
import { Overline } from "./overline";
import { Button } from "@/components/ui/button";

type CTASectionProps = {
  overline?: string;
  title: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

/** Closing call-to-action — split layout with a real admissions panel. */
export async function CTASection({
  overline,
  title,
  description,
  primary = { label: "Apply to NGA", href: "/admissions/apply" },
  secondary = { label: "Book a campus visit", href: "/admissions/visit" },
}: CTASectionProps) {
  const settings = await getSettings();
  overline ??= settings.admissionsBanner;
  return (
    <Section tone="deep" className="grain overflow-hidden">
      {/* Ember glow — the flame */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/2 size-[34rem] -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(232,118,27,0.55), rgba(212,175,55,0.18) 45%, transparent 70%)",
        }}
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Message */}
          <Reveal>
            <Overline className="text-gold-400">{overline}</Overline>
            <h2 className="mt-6 text-balance font-display text-display-md font-bold leading-[1.05] tracking-tight text-white">
              {title}
            </h2>
            {description && (
              <p className="mt-6 max-w-xl text-lead text-pretty text-white/70">
                {description}
              </p>
            )}
          </Reveal>

          {/* Action panel */}
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
              <p className="font-display text-xl font-semibold text-white">
                Start a conversation
              </p>
              <p className="mt-2 text-sm text-white/60">
                Limited places across all year groups for the 2026 academic year.
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <Button asChild variant="accent" size="lg" withArrow>
                  <Link href={primary.href}>{primary.label}</Link>
                </Button>
                <Button asChild variant="onDark" size="lg">
                  <Link href={secondary.href}>{secondary.label}</Link>
                </Button>
              </div>

              <ul className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/70">
                <li className="flex items-center gap-3">
                  <MapPin className="size-4 shrink-0 text-gold-400" aria-hidden />
                  {settings.address}
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-gold-400" aria-hidden />
                  <a href={`tel:${settings.phone}`} className="link-underline">
                    {settings.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0 text-gold-400" aria-hidden />
                  <a href={`mailto:${settings.email}`} className="link-underline">
                    {settings.email}
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
