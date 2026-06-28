import { cva, type VariantProps } from "class-variance-authority";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
  {
    variants: {
      variant: {
        default: "bg-muted text-muted-foreground",
        navy: "bg-navy-100 text-navy-800",
        gold: "bg-gold-100 text-gold-700",
        ember: "bg-ember-500/12 text-ember-600",
        outline: "border border-border-strong text-foreground",
        onDark: "border border-white/20 text-white/80",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function Badge({
  children,
  className,
  variant,
}: { children: ReactNode; className?: string } & VariantProps<
  typeof badgeVariants
>) {
  return <span className={cn(badgeVariants({ variant, className }))}>{children}</span>;
}
