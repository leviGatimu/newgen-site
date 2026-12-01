"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  LayoutDashboard,
  Newspaper,
  CalendarDays,
  Megaphone,
  Users,
  Quote,
  Handshake,
  Mail,
  FileText,
  Shield,
  Briefcase,
  Images,
  Settings,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { AdminRole } from "@/lib/generated/prisma/enums";

type Item = {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  ownerOnly?: boolean;
  badge?: "messages" | "applications";
};

const groups: { heading: string; items: Item[] }[] = [
  {
    heading: "Overview",
    items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    heading: "Inbox",
    items: [
      { label: "Applications", href: "/admin/applications", icon: FileText, badge: "applications" },
      { label: "Messages", href: "/admin/messages", icon: Mail, badge: "messages" },
    ],
  },
  {
    heading: "Content",
    items: [
      { label: "News & blog", href: "/admin/posts", icon: Newspaper },
      { label: "Events", href: "/admin/events", icon: CalendarDays },
      { label: "Announcements", href: "/admin/announcements", icon: Megaphone },
      { label: "Careers", href: "/admin/jobs", icon: Briefcase },
      { label: "Media library", href: "/admin/media", icon: Images },
    ],
  },
  {
    heading: "People",
    items: [
      { label: "Leadership & staff", href: "/admin/people", icon: Users },
      { label: "Testimonials", href: "/admin/testimonials", icon: Quote },
      { label: "Partners", href: "/admin/partners", icon: Handshake },
    ],
  },
  {
    heading: "Settings",
    items: [
      { label: "Site settings", href: "/admin/settings", icon: Settings },
      { label: "Admin users", href: "/admin/users", icon: Shield, ownerOnly: true },
    ],
  },
];

export type InboxCounts = { messages: number; applications: number };

function Nav({ role, counts, onNavigate }: { role: AdminRole; counts: InboxCounts; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="flex flex-1 flex-col gap-6 overflow-y-auto p-4">
      {groups.map((group) => {
        const items = group.items.filter((i) => !i.ownerOnly || role === "OWNER");
        if (items.length === 0) return null;
        return (
          <div key={group.heading} className="flex flex-col gap-0.5">
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35">{group.heading}</p>
            {items.map(({ label, href, icon: Icon, badge }) => {
              const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
              const count = badge ? counts[badge] : 0;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    active ? "bg-white/10 font-medium text-white" : "text-white/60 hover:bg-white/5 hover:text-white",
                  )}
                >
                  <Icon className={cn("size-4 shrink-0", active && "text-gold-400")} aria-hidden />
                  <span className="flex-1">{label}</span>
                  {count > 0 && (
                    <span className="rounded-full bg-gold-400 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-navy-950">
                      {count > 99 ? "99+" : count}
                      <span className="sr-only"> new</span>
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <Link href="/admin" className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-5">
      <Image src="/brand/logo.png" alt="" width={30} height={30} className="size-8" />
      <span className="leading-tight">
        <span className="block font-display text-sm font-bold text-white">New Generation</span>
        <span className="block text-[11px] uppercase tracking-[0.14em] text-gold-400">Admin</span>
      </span>
    </Link>
  );
}

function ViewSite() {
  return (
    <a
      href="/"
      target="_blank"
      rel="noreferrer"
      className="m-4 flex items-center justify-between rounded-lg border border-white/10 px-3 py-2.5 text-sm text-white/70 transition-colors hover:border-white/25 hover:text-white"
    >
      View website
      <ExternalLink className="size-3.5" aria-hidden />
    </a>
  );
}

export function AdminSidebar({ role, counts }: { role: AdminRole; counts: InboxCounts }) {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-navy-950 lg:flex">
      <Brand />
      <Nav role={role} counts={counts} />
      <ViewSite />
    </aside>
  );
}

/** Slide-out version of the sidebar for phones and tablets. */
export function MobileNav({ role, counts }: { role: AdminRole; counts: InboxCounts }) {
  // Nav links close the drawer themselves (onNavigate), so no route effect is needed.
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  const total = counts.messages + counts.applications;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative grid size-10 place-items-center rounded-lg border border-border text-foreground lg:hidden"
        aria-label="Open menu"
        aria-expanded={open}
      >
        <Menu className="size-5" />
        {total > 0 && <span className="absolute -right-1 -top-1 size-2.5 rounded-full bg-gold-500 ring-2 ring-surface" />}
      </button>
      {/* Portalled to <body>: the header's backdrop-filter would otherwise
          become the containing block for this fixed overlay and clip it. */}
      {open && createPortal(
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <button type="button" className="absolute inset-0 bg-navy-950/60" aria-label="Close menu" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-navy-950 shadow-2xl">
            <div className="flex items-center justify-between pr-3">
              <Brand />
              <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-lg text-white/70 hover:text-white" aria-label="Close menu">
                <X className="size-5" />
              </button>
            </div>
            <Nav role={role} counts={counts} onNavigate={() => setOpen(false)} />
            <ViewSite />
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
