"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { MegaMenuPanel } from "./mega-menu";
import { MobileNav } from "./mobile-nav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        onMouseLeave={() => setActiveMenu(null)}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled
            ? "border-b border-white/10 bg-navy-900/90 shadow-lg backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-18 max-w-[88rem] items-center justify-between gap-6 px-6 sm:px-8 lg:px-12">
          <Logo tone="light" />

          {/* Desktop nav */}
          <nav className="hidden items-center lg:flex">
            {mainNav.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveMenu(item.label)}
              >
                <Link
                  href={item.href}
                  className="relative inline-flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
                <MegaMenuPanel item={item} open={activeMenu === item.label} />
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <Button asChild variant="onDark" size="sm">
              <Link href="/admissions/visit">Visit</Link>
            </Button>
            <Button asChild variant="accent" size="sm" withArrow>
              <Link href="/admissions/apply">Apply</Link>
            </Button>
          </div>

          {/* Mobile trigger */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
