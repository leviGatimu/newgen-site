"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { NavItem } from "@/config/navigation";
import { ImagePlate } from "@/components/brand/image-plate";

export function MegaMenuPanel({
  item,
  open,
}: {
  item: NavItem;
  open: boolean;
}) {
  if (!item.columns) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed left-1/2 top-[4.25rem] z-50 w-[min(60rem,calc(100vw-3rem))] -translate-x-1/2"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_0.9fr]">
              {item.columns.map((col) => (
                <div key={col.heading} className="border-border p-6 md:border-r">
                  <p className="overline mb-4 text-muted-foreground">
                    {col.heading}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noreferrer" : undefined}
                          className="group/link flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            {link.label}
                            {link.external && (
                              <span className="rounded bg-gold-100 px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-gold-700">
                                New
                              </span>
                            )}
                          </span>
                          {link.external ? (
                            <ArrowUpRight className="size-3.5 text-accent-strong opacity-60 transition-opacity group-hover/link:opacity-100" />
                          ) : (
                            <ArrowRight className="size-3.5 -translate-x-1 text-accent-strong opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100" />
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {item.featured && (
                <Link
                  href={item.featured.href}
                  className="group/feat relative flex min-h-64 flex-col justify-end overflow-hidden p-6"
                >
                  <ImagePlate
                    src={item.featured.image}
                    className="absolute inset-0 z-0 transition-transform duration-700 group-hover/feat:scale-105"
                    ratio="auto"
                    rounded={false}
                    seed={3}
                  />
                  <div className="absolute inset-0 z-0 bg-gradient-to-t from-navy-950/95 via-navy-900/45 to-navy-900/10" />
                  <span className="relative z-10 overline text-gold-400">
                    {item.featured.label}
                  </span>
                  <p className="relative z-10 mt-2 font-display text-lg font-medium leading-snug text-white">
                    {item.featured.title}
                  </p>
                  <p className="relative z-10 mt-1.5 text-sm text-white/70">
                    {item.featured.description}
                  </p>
                  <span className="relative z-10 mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-white">
                    Discover
                    <ArrowRight className="size-3.5 transition-transform group-hover/feat:translate-x-1" />
                  </span>
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
