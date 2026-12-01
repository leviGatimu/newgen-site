"use client";

import { useReducedMotion } from "framer-motion";
import { ReactLenis } from "lenis/react";
import { type PropsWithChildren } from "react";

/**
 * Global Lenis smooth scroll.
 *
 * `lerp` only — never `lerp` + `duration` together. With `duration` set,
 * Lenis ignores lerp and runs a fixed-length eased animation per input event,
 * so every wheel tick queues a full second of catch-up and the page reads as
 * laggy. `lerp` chases the target each frame instead, which stays responsive.
 *
 * Touch is left on the native scroller: hijacking it costs more than it buys
 * and is the usual source of stutter on phones.
 */
export function SmoothScroll({ children }: PropsWithChildren) {
  // SSR-safe and reactive, unlike reading matchMedia during render.
  const prefersReduced = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.14,
        wheelMultiplier: 1,
        smoothWheel: !prefersReduced,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
