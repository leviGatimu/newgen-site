import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Container } from "./section";
import { Overline } from "./overline";

type Crumb = { label: string; href: string };

type PageHeroProps = {
  overline?: string;
  title: string;
  description?: string;
  image: string;
  imageAlt?: string;
  crumbs?: Crumb[];
};

/** Standard dark hero for inner pages — full-bleed photo + navy overlay. */
export function PageHero({
  overline,
  title,
  description,
  image,
  imageAlt = "",
  crumbs = [],
}: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[62vh] flex-col justify-end overflow-hidden bg-navy-950 pt-28 text-white">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/80 to-transparent" />

      <Container className="relative pb-16 lg:pb-20">
        {crumbs.length > 0 && (
          <nav className="mb-6 flex items-center gap-1.5 text-xs text-white/60">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.href} className="flex items-center gap-1.5">
                <ChevronRight className="size-3" />
                <Link href={c.href} className="transition-colors hover:text-white">
                  {c.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        {overline && <Overline className="text-gold-400">{overline}</Overline>}
        <h1 className="mt-5 max-w-4xl text-balance font-display text-display-lg font-extrabold leading-[1.02] tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-pretty text-lg text-white/80">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
