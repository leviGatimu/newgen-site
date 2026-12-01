"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeRise, staggerChild, staggerParent } from "./variants";

/** Motion HTML tags we allow as the reveal wrapper. */
type MotionTagName = "div" | "section" | "ul" | "ol" | "li" | "span" | "article";

type RevealProps = HTMLMotionProps<"div"> & {
  as?: MotionTagName;
  /** Stagger direct children using the house child variant. */
  stagger?: boolean;
  /** Delay before the reveal begins. */
  delay?: number;
  once?: boolean;
};

/**
 * Scroll-triggered reveal wrapper. Drop around any block to fade + rise it
 * into view. Use `stagger` to cascade children that are themselves
 * `RevealChild`s. Honors reduced-motion via the global CSS override.
 */
export function Reveal({
  as = "div",
  stagger = false,
  delay = 0,
  once = true,
  children,
  ...props
}: RevealProps) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
      variants={stagger ? staggerParent : fadeRise}
      transition={delay ? { delay } : undefined}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

/** A child inside a `Reveal stagger` block. */
export function RevealChild({
  as = "div",
  children,
  ...props
}: HTMLMotionProps<"div"> & { as?: MotionTagName }) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag variants={staggerChild} {...props}>
      {children}
    </MotionTag>
  );
}
