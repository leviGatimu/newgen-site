"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Scroll-coupled drift for a full-bleed image layer.
 *
 * Kept in its own client component so the ~80 non-parallax `ImagePlate`s on
 * the site never mount a scroll subscription or re-measure themselves on
 * every frame. The ref sits on an untransformed wrapper — measuring the
 * moving layer itself would feed its own offset back into the transform.
 */
export function ParallaxLayer({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div
        className="absolute inset-0"
        style={{ y, scale: 1.12 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
