"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { EASE_OUT_EXPO } from "@/components/motion/variants";

const SLIDE_MS = 5000;

const backgrounds = [
  "/images/assets/asset11.jpg",
  "/images/nga/event-robotics.png",
  "/images/assets/asset7.jpeg",
  "/images/nga/secondary.jpg",
  "/images/auditorium.jpg",
  "/images/showcase/school-community.jpg",
];

const chips = ["Cambridge curriculum", "Christ-centred values", "STEM · AI · Robotics"];
const headline = ["Where the next", "generation", "begins."];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  // Once the hero is scrolled past there is nothing to see, but the slide
  // timer and its full-viewport Ken Burns transform would otherwise keep
  // running for the whole page. Stop rotating while it's off screen.
  const inView = useInView(sectionRef, { amount: 0.15 });
  const [active, setActive] = useState(0);
  const next = useCallback(
    () => setActive((i) => (i + 1) % backgrounds.length),
    [],
  );

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(next, SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, next, inView]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy-950 text-white"
    >
      {/* Rotating backgrounds */}
      <AnimatePresence>
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.1 }, scale: { duration: 6, ease: "linear" } }}
          className="absolute inset-0 -z-20"
        >
          <Image
            src={backgrounds[active]}
            alt=""
            fill
            // Only the first slide is LCP. Marking all five `priority` emits
            // a preload for each rotation and fights the critical path.
            priority={active === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlays */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/65 to-navy-950/40" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/90 via-navy-950/45 to-transparent" />

      {/* Content */}
      <div className="mx-auto w-full max-w-[88rem] px-6 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-28">
        <h1 className="max-w-4xl font-display text-display-xl font-extrabold leading-[1.04] tracking-tight">
          {headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="block"
                initial={{ y: "115%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, delay: 0.1 + i * 0.1, ease: EASE_OUT_EXPO }}
              >
                {i === 1 ? <span className="text-gold-400">{line}</span> : line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE_OUT_EXPO }}
          className="mt-6 max-w-xl text-pretty text-base text-white/85 sm:text-lg"
        >
          A Christ-centred Cambridge school in Kigali, pairing academic rigour
          with robotics, AI and coding — and Africa&rsquo;s first International
          Olympiad in AI hub.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: EASE_OUT_EXPO }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Button asChild variant="accent" size="lg" withArrow>
            <Link href="/admissions/apply">Apply for 2026</Link>
          </Button>
          <Button asChild variant="onDark" size="lg">
            <Link href="/about/story">
              Discover NGA
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3"
        >
          {chips.map((chip) => (
            <li key={chip} className="flex items-center gap-2.5 text-sm font-medium text-white/75">
              <span className="size-1.5 rounded-full bg-gold-400" />
              {chip}
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 right-6 z-10 hidden items-center gap-2 sm:right-8 sm:flex lg:right-12">
        {backgrounds.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Show image ${i + 1}`}
            className="h-1 overflow-hidden rounded-full bg-white/25 transition-all"
            style={{ width: active === i ? 32 : 14 }}
          >
            {active === i && (
              <motion.span
                key={active}
                // scaleX, not width: animating width relayouts the page on
                // every frame for the entire life of the carousel.
                className="block h-full w-full origin-left bg-gold-400"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
