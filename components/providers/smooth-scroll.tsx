"use client";

import { ReactLenis } from "lenis/react";
import { type PropsWithChildren } from "react";

/**
 * Global Lenis smooth scroll. Respects prefers-reduced-motion by letting
 * Lenis fall back to native scrolling when the user opts out.
 */
export function SmoothScroll({ children }: PropsWithChildren) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.1,
        smoothWheel: !prefersReduced,
      }}
    >
      {children}
    </ReactLenis>
  );
}
