import { type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "default" | "muted" | "primary" | "deep";

const toneStyles: Record<Tone, string> = {
  default: "bg-background text-foreground",
  muted: "bg-muted text-foreground",
  primary: "bg-primary text-primary-foreground",
  deep: "bg-navy-950 text-primary-foreground",
};

const spacing = {
  sm: "py-16 sm:py-20",
  md: "py-20 sm:py-28",
  lg: "py-24 sm:py-32 lg:py-40",
} as const;

type SectionProps = {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  space?: keyof typeof spacing;
  as?: ElementType;
  id?: string;
};

/** Vertical rhythm primitive — owns section padding + background tone. */
export function Section({
  children,
  className,
  tone = "default",
  space = "lg",
  as: Tag = "section",
  id,
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative isolate",
        toneStyles[tone],
        spacing[space],
        className,
      )}
    >
      {children}
    </Tag>
  );
}

const widths = {
  default: "max-w-7xl",
  wide: "max-w-[88rem]",
  narrow: "max-w-3xl",
  prose: "max-w-2xl",
} as const;

type ContainerProps = {
  children: ReactNode;
  className?: string;
  width?: keyof typeof widths;
};

/** Horizontal gutter primitive — owns max-width + page margins. */
export function Container({
  children,
  className,
  width = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 sm:px-8 lg:px-12",
        widths[width],
        className,
      )}
    >
      {children}
    </div>
  );
}
