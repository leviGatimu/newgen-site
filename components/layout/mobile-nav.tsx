"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { mainNav } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";

export function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  // Lock scroll while open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-navy-950/40 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-[min(22rem,90vw)] flex-col bg-surface lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <Logo />
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-muted"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="flex flex-col">
                {mainNav.map((item) => {
                  const isOpen = expanded === item.label;
                  return (
                    <li key={item.label} className="border-b border-border/60">
                      {item.columns ? (
                        <>
                          <button
                            onClick={() =>
                              setExpanded(isOpen ? null : item.label)
                            }
                            className="flex w-full items-center justify-between px-3 py-3.5 text-left font-display text-lg font-medium text-foreground"
                            aria-expanded={isOpen}
                          >
                            {item.label}
                            <ChevronDown
                              className={`size-4 text-muted-foreground transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="flex flex-col gap-0.5 pb-3">
                                  {item.columns.flatMap((c) => c.links).map((link) => (
                                    <Link
                                      key={link.href}
                                      href={link.href}
                                      target={link.external ? "_blank" : undefined}
                                      rel={link.external ? "noreferrer" : undefined}
                                      onClick={onClose}
                                      className="flex items-center gap-1.5 rounded-lg px-6 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                    >
                                      {link.label}
                                      {link.external && (
                                        <ArrowUpRight className="size-3.5 text-accent-strong" />
                                      )}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="block px-3 py-3.5 font-display text-lg font-medium text-foreground"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-col gap-2 border-t border-border p-5">
              <Button asChild variant="accent" size="lg" withArrow>
                <Link href="/admissions/apply" onClick={onClose}>
                  Apply to NGA
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/admissions/visit" onClick={onClose}>
                  Book a campus visit
                </Link>
              </Button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
