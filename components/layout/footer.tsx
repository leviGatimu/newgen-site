import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getSettings } from "@/lib/data/public";
import { Container } from "@/components/brand/section";
import { Logo } from "./logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "./social-icons";

export async function Footer() {
  const settings = await getSettings();
  // Only networks with a real URL set in Admin → Settings are shown.
  const socials = [
    { Icon: InstagramIcon, href: settings.social.instagram, label: "Instagram" },
    { Icon: FacebookIcon, href: settings.social.facebook, label: "Facebook" },
    { Icon: LinkedinIcon, href: settings.social.linkedin, label: "LinkedIn" },
    { Icon: YoutubeIcon, href: settings.social.youtube, label: "YouTube" },
  ].filter((s) => Boolean(s.href));
  return (
    <footer className="grain relative overflow-hidden bg-navy-950 text-white/70">
      <Container className="relative py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_2fr]">
          {/* Brand column */}
          <div className="flex flex-col">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-pretty text-white/60">
              A Cambridge international school in Kigali, pairing academic
              excellence with a world-class innovation and coding programme.
            </p>
            <ul className="mt-8 flex flex-col gap-3 text-sm">
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-gold-400" aria-hidden />
                {settings.address}
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-gold-400" aria-hidden />
                <a href={`mailto:${settings.email}`} className="link-underline">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-gold-400" aria-hidden />
                <a href={`tel:${settings.phone}`} className="link-underline">
                  {settings.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <p className="overline mb-4 text-gold-400">{col.heading}</p>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/60 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="grid size-9 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold-400 hover:text-gold-400"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
