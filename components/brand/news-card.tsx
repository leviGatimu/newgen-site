import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NewsItem } from "@/content/types";
import { cn } from "@/lib/utils";
import { ImagePlate } from "./image-plate";

type NewsCardProps = {
  item: NewsItem;
  /** Featured cards render larger with a bigger image. */
  featured?: boolean;
  seed?: number;
  className?: string;
};

export function NewsCard({ item, featured = false, seed = 0, className }: NewsCardProps) {
  const external = item.href.startsWith("http");
  return (
    <Link
      href={item.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cn(
        "group flex flex-col gap-5 outline-none",
        featured && "lg:gap-7",
        className,
      )}
    >
      <div className="overflow-hidden rounded-xl">
        <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
          <ImagePlate
            src={item.image}
            label={item.category}
            ratio={featured ? "wide" : "landscape"}
            seed={seed}
            rounded={false}
          />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
          <span className="overline text-accent-strong">{item.category}</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-border-strong" />
          <span className="text-xs">{item.date}</span>
          {item.readingTime && (
            <>
              <span aria-hidden className="h-1 w-1 rounded-full bg-border-strong" />
              <span className="text-xs font-medium text-foreground/70">
                {item.readingTime}
              </span>
            </>
          )}
        </div>
        <h3
          className={cn(
            "text-pretty font-display font-medium leading-snug text-foreground transition-colors group-hover:text-primary",
            featured ? "text-display-sm" : "text-xl",
          )}
        >
          {item.title}
        </h3>
        <p className="text-pretty text-muted-foreground">{item.excerpt}</p>
        <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          {external ? "Read in the press" : "Read story"}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
