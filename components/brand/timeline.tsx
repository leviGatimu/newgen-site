"use client";

import { motion } from "framer-motion";
import type { TimelineStep } from "@/content/types";

/** Vertical student-journey timeline with a line that draws in on scroll. */
export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="relative">
      {/* Track */}
      <div
        aria-hidden
        className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-1/2 md:-translate-x-1/2"
      />
      <motion.div
        aria-hidden
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "-20% 0px" }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "top" }}
        className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent to-primary md:left-1/2 md:-translate-x-1/2"
      />

      {steps.map((step, i) => {
        const left = i % 2 === 0;
        return (
          <li
            key={step.stage}
            className="relative grid grid-cols-[auto_1fr] gap-x-6 pb-12 last:pb-0 md:grid-cols-2 md:gap-x-16"
          >
            {/* Node */}
            <span
              aria-hidden
              className="absolute left-0 top-1.5 z-10 grid size-4 place-items-center rounded-full border-2 border-accent bg-background md:left-1/2 md:-translate-x-1/2"
            >
              <span className="size-1.5 rounded-full bg-accent" />
            </span>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={[
                "col-start-2 md:col-span-1",
                left
                  ? "md:col-start-1 md:pr-16 md:text-right"
                  : "md:col-start-2 md:pl-16",
              ].join(" ")}
            >
              <div className="flex flex-col gap-1">
                <div
                  className={[
                    "flex items-baseline gap-3",
                    left ? "md:justify-end" : "",
                  ].join(" ")}
                >
                  <span className="overline text-accent-strong">{step.stage}</span>
                  <span className="text-sm text-muted-foreground">{step.ages}</span>
                </div>
                <h3 className="font-display text-xl font-medium text-foreground">
                  {step.title}
                </h3>
                <p className="text-pretty text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
