"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type Ratio = "square" | "portrait" | "landscape" | "wide" | "tall" | "auto";

const ratioClass: Record<Ratio, string> = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
  tall: "aspect-[3/4]",
  auto: "",
};

type ImagePlateProps = {
  src?: string;
  alt?: string;
  ratio?: Ratio;
  className?: string;
  rounded?: boolean;
  parallax?: boolean;
  priority?: boolean;
  /** Shown on the branded placeholder when no `src` is supplied. */
  label?: string;
  /** Varies the placeholder duotone (0–5). */
  seed?: number;
  sizes?: string;
  children?: React.ReactNode;
};

const placeholderTints = [
  "from-navy-800 via-navy-700 to-navy-900",
  "from-navy-900 via-navy-800 to-navy-700",
  "from-navy-700 via-navy-800 to-navy-950",
  "from-navy-800 via-navy-900 to-navy-800",
  "from-navy-950 via-navy-800 to-navy-700",
  "from-navy-700 via-navy-900 to-navy-900",
];

/**
 * Editorial image frame. Renders a real photograph when `src` is set,
 * otherwise a branded duotone placeholder so the layout always reads as
 * intentional. `parallax` adds a subtle scroll-coupled drift.
 */
export function ImagePlate({
  src,
  alt = "",
  ratio = "landscape",
  className,
  rounded = true,
  parallax = false,
  priority = false,
  label,
  seed = 0,
  sizes = "(max-width: 768px) 100vw, 50vw",
  children,
}: ImagePlateProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative isolate overflow-hidden bg-muted",
        rounded && "rounded-xl",
        ratioClass[ratio],
        className,
      )}
    >
      {src ? (
        <>
          <motion.div
            className="absolute inset-0"
            style={parallax ? { y, scale: 1.12 } : undefined}
          >
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              className="object-cover"
            />
          </motion.div>
          {/* Cohesion: faint brand tint + caption legibility */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-navy-950/10 mix-blend-multiply"
          />
          {label && (
            <>
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-950/80 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-5">
                <span className="h-px w-6 bg-gold-400" />
                <span className="overline text-white/90">{label}</span>
              </div>
            </>
          )}
        </>
      ) : (
        <div
          className={cn(
            "absolute inset-0 grain bg-gradient-to-br",
            placeholderTints[seed % placeholderTints.length],
          )}
        >
          {/* warm flame glow */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(120% 90% at 80% 110%, rgba(232,118,27,0.45), transparent 55%), radial-gradient(circle at 20% 10%, rgba(212,175,55,0.35), transparent 45%)",
            }}
          />
          {/* fine engraved guide lines */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(115deg, transparent 0 49.6%, #fff 49.6% 50.2%, transparent 50.2%), linear-gradient(115deg, transparent 0 24.7%, #fff 24.7% 25%, transparent 25%)",
            }}
          />
          {/* large faint flame monogram */}
          <span
            aria-hidden
            className="absolute -bottom-6 -right-3 select-none font-display text-[9rem] font-bold leading-none text-white/[0.06]"
          >
            NGA
          </span>
          {label && (
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-5">
              <span className="h-px w-6 bg-gold-400/90" />
              <span className="overline text-white/80">{label}</span>
            </div>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
