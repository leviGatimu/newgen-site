import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { Overline } from "./overline";

type SectionHeaderProps = {
  overline?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Optional slot rendered to the right of the heading (e.g. a CTA). */
  aside?: ReactNode;
};

/** Standard editorial header: overline → title → description. */
export function SectionHeader({
  overline,
  title,
  description,
  align = "left",
  className,
  aside,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center",
        className,
      )}
    >
      <Reveal
        className={cn(
          "max-w-2xl",
          align === "center" && "mx-auto text-center",
        )}
      >
        {overline && <Overline className="mb-5">{overline}</Overline>}
        <h2 className="text-display-sm text-balance text-foreground md:text-display-md">
          {title}
        </h2>
        {description && (
          <p className="mt-5 text-lead text-pretty text-muted-foreground">
            {description}
          </p>
        )}
      </Reveal>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
