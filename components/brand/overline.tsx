import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type OverlineProps = {
  children: ReactNode;
  className?: string;
  /** Render the small leading tick mark. */
  marker?: boolean;
};

/** Mono uppercase kicker used above section headings. */
export function Overline({ children, className, marker = true }: OverlineProps) {
  return (
    <span
      className={cn(
        "overline inline-flex items-center gap-2.5 text-muted-foreground",
        className,
      )}
    >
      {marker && (
        <span
          aria-hidden
          className="h-px w-6 bg-accent-strong"
        />
      )}
      {children}
    </span>
  );
}
