import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-navy-900 shadow-sm hover:shadow-md",
        accent:
          "bg-accent text-accent-foreground hover:bg-accent-strong shadow-sm hover:shadow-md",
        outline:
          "border border-border-strong bg-transparent text-foreground hover:border-primary hover:bg-muted",
        ghost: "bg-transparent text-foreground hover:bg-muted",
        link: "h-auto rounded-none p-0 text-foreground underline-offset-4 hover:text-primary",
        // No backdrop-blur: these sit over the scrolling hero, so a blur here
        // is re-sampled every frame for a barely visible effect.
        onDark:
          "border border-white/25 bg-white/10 text-white hover:bg-white hover:text-navy-900",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Append an arrow that nudges on hover. */
  withArrow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, withArrow, children, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        <Slottable>{children}</Slottable>
        {withArrow && (
          <ArrowRight
            className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1"
            aria-hidden
          />
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
