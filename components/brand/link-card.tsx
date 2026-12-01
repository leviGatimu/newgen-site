import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type LinkCardProps = {
  href: string;
  title: string;
  description: string;
  /** Photo header. Takes precedence over `icon`. */
  image?: string;
  icon?: LucideIcon;
  className?: string;
};

/** A whole-card link used on section hub pages (About, Academics, Resources). */
export function LinkCard({
  href,
  title,
  description,
  image,
  icon: Icon,
  className,
}: LinkCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      {image && (
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
          <div aria-hidden className="absolute inset-0 bg-navy-950/10" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {!image && Icon && (
          <span className="mb-5 grid size-11 place-items-center rounded-xl bg-navy-900 text-gold-400">
            <Icon className="size-5" aria-hidden />
          </span>
        )}
        <h3 className="font-display text-lg font-semibold text-foreground">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-pretty text-sm text-muted-foreground">
          {description}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          Explore
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
