import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Images,
  Mail,
  Megaphone,
  Newspaper,
  PenSquare,
  Plus,
  Users,
  Briefcase,
  Activity,
  type LucideIcon,
} from "lucide-react";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/session";
import { Badge, Card, fmtDateTime, timeAgo } from "@/components/admin/ui";
import { statusMeta } from "./applications/status";

export const metadata: Metadata = { title: "Dashboard" };

function greeting() {
  const h = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Kigali", hour: "numeric", hour12: false }).format(new Date()));
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

const entityIcon: Record<string, LucideIcon> = {
  post: Newspaper,
  event: CalendarDays,
  announcement: Megaphone,
  person: Users,
  job: Briefcase,
  media: Images,
  application: FileText,
  message: Mail,
};

const entityNoun: Record<string, string> = {
  post: "post",
  event: "event",
  announcement: "announcement",
  person: "person",
  job: "job opening",
  media: "image",
  application: "application",
  message: "message",
  testimonial: "testimonial",
  partner: "partner",
  admin: "admin account",
};

/** Activity row → a readable phrase: "created an event", "updated the site settings". */
function describe(action: string, entity: string) {
  if (action === "settings") return "updated the site settings";
  const noun = entityNoun[entity] ?? entity;
  const article = /^[aeiou]/.test(noun) ? "an" : "a";
  if (action === "status") return `moved ${article} ${noun}`;
  if (action === "uploaded") return `uploaded`;
  return `${action} ${article} ${noun}`;
}

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const { denied } = await searchParams;
  const user = await getCurrentUser();
  const now = new Date();

  const [
    newApplications,
    newMessages,
    upcomingCount,
    publishedPosts,
    drafts,
    applications,
    messages,
    upcoming,
    activity,
    peopleCount,
    openJobs,
    mediaCount,
  ] = await Promise.all([
    db.application.count({ where: { status: "NEW" } }),
    db.contactMessage.count({ where: { status: "NEW" } }),
    db.event.count({ where: { status: "PUBLISHED", startsAt: { gte: now } } }),
    db.post.count({ where: { status: "PUBLISHED" } }),
    db.post.count({ where: { status: "DRAFT" } }),
    db.application.findMany({ where: { status: { in: ["NEW", "IN_REVIEW"] } }, orderBy: { createdAt: "desc" }, take: 5 }),
    db.contactMessage.findMany({ where: { status: "NEW" }, orderBy: { createdAt: "desc" }, take: 5 }),
    db.event.findMany({ where: { status: "PUBLISHED", startsAt: { gte: now } }, orderBy: { startsAt: "asc" }, take: 4 }),
    db.activityLog.findMany({ orderBy: { createdAt: "desc" }, take: 10, include: { user: { select: { name: true } } } }),
    db.person.count({ where: { isActive: true } }),
    db.job.count({ where: { status: "OPEN" } }),
    db.media.count(),
  ]);

  const stats = [
    { label: "New applications", value: newApplications, icon: FileText, href: "/admin/applications?status=NEW", hot: newApplications > 0 },
    { label: "Unread messages", value: newMessages, icon: Mail, href: "/admin/messages", hot: newMessages > 0 },
    { label: "Upcoming events", value: upcomingCount, icon: CalendarDays, href: "/admin/events" },
    { label: "Published posts", value: publishedPosts, icon: Newspaper, href: "/admin/posts", note: drafts ? `${drafts} draft${drafts === 1 ? "" : "s"}` : undefined },
  ];

  const quick = [
    { label: "Write a post", href: "/admin/posts/new", icon: PenSquare },
    { label: "Add an event", href: "/admin/events/new", icon: CalendarDays },
    { label: "Post an announcement", href: "/admin/announcements/new", icon: Megaphone },
    { label: "Upload photos", href: "/admin/media", icon: Images },
  ];

  return (
    <div className="flex flex-col gap-8">
      {denied && (
        <p role="alert" className="rounded-xl bg-error/10 px-4 py-3 text-sm text-error">
          That page is for owners only.
        </p>
      )}

      {/* Welcome */}
      <section className="relative overflow-hidden rounded-3xl bg-navy-950 p-7 text-white sm:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.55), transparent 65%)" }}
        />
        <p className="relative text-sm text-gold-400">
          {new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Kigali", weekday: "long", day: "numeric", month: "long" }).format(now)}
        </p>
        <h1 className="relative mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {greeting()}, {user?.name.split(" ")[0]}
        </h1>
        <p className="relative mt-2 max-w-xl text-white/70">
          {newApplications + newMessages > 0
            ? `You have ${[newApplications && `${newApplications} new application${newApplications === 1 ? "" : "s"}`, newMessages && `${newMessages} unread message${newMessages === 1 ? "" : "s"}`].filter(Boolean).join(" and ")} waiting.`
            : "Your inbox is clear. Here's what's happening on the website."}
        </p>
        <div className="relative mt-7 flex flex-wrap gap-2">
          {quick.map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm text-white transition-colors hover:bg-white hover:text-navy-950"
            >
              <q.icon className="size-4" aria-hidden />
              {q.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href, hot, note }) => (
          <Link
            key={label}
            href={href}
            className="group flex flex-col rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/40 sm:p-6"
          >
            <span className={hot ? "grid size-10 place-items-center rounded-xl bg-gold-100 text-gold-700" : "grid size-10 place-items-center rounded-xl bg-muted text-muted-foreground"}>
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="mt-5 font-display text-3xl font-bold tabular-nums text-foreground">{value}</span>
            <span className="mt-1 flex items-center justify-between gap-2 text-sm text-muted-foreground">
              {label}
              <ArrowRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
            </span>
            {note && <span className="mt-1 text-xs text-muted-foreground">{note}</span>}
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Needs attention */}
        <div className="flex flex-col gap-6">
          <Card>
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="font-display font-semibold text-foreground">Applications to review</h2>
              <Link href="/admin/applications" className="text-sm font-medium text-primary hover:underline">All applications</Link>
            </div>
            {applications.length === 0 ? (
              <p className="px-6 py-8 text-sm text-muted-foreground">Nothing waiting. New applications from the website will appear here.</p>
            ) : (
              <ul className="divide-y divide-border">
                {applications.map((a) => (
                  <li key={a.id}>
                    <Link href={`/admin/applications/${a.id}`} className="flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-muted/60">
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-foreground">{a.studentName}</span>
                        <span className="block truncate text-xs text-muted-foreground">{a.yearGroup} · {a.parentName}</span>
                      </span>
                      <span className="hidden text-xs text-muted-foreground sm:block">{timeAgo(a.createdAt)}</span>
                      <Badge tone={statusMeta[a.status].tone}>{statusMeta[a.status].label}</Badge>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card>
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="font-display font-semibold text-foreground">Unread messages</h2>
              <Link href="/admin/messages" className="text-sm font-medium text-primary hover:underline">Inbox</Link>
            </div>
            {messages.length === 0 ? (
              <p className="px-6 py-8 text-sm text-muted-foreground">All caught up.</p>
            ) : (
              <ul className="divide-y divide-border">
                {messages.map((m) => (
                  <li key={m.id}>
                    <Link href={`/admin/messages/${m.id}`} className="block px-6 py-3.5 transition-colors hover:bg-muted/60">
                      <span className="flex justify-between gap-4 text-sm">
                        <span className="truncate font-medium text-foreground">{m.name}</span>
                        <span className="shrink-0 text-xs text-muted-foreground">{timeAgo(m.createdAt)}</span>
                      </span>
                      <span className="block truncate text-sm text-muted-foreground">
                        {m.subject ? `${m.subject} — ` : ""}
                        {m.message}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card>
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="font-display font-semibold text-foreground">Coming up</h2>
              <Link href="/admin/events/new" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                <Plus className="size-3.5" aria-hidden /> Event
              </Link>
            </div>
            {upcoming.length === 0 ? (
              <p className="px-6 py-8 text-sm text-muted-foreground">No upcoming events on the website.</p>
            ) : (
              <ul className="divide-y divide-border">
                {upcoming.map((e) => (
                  <li key={e.id}>
                    <Link href={`/admin/events/${e.id}`} className="flex items-center gap-4 px-6 py-3 transition-colors hover:bg-muted/60">
                      <span className="flex w-12 shrink-0 flex-col items-center rounded-lg bg-primary py-1.5 text-primary-foreground">
                        <span className="font-display text-lg font-bold leading-none">
                          {new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Kigali", day: "numeric" }).format(e.startsAt)}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-gold-400">
                          {new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Kigali", month: "short" }).format(e.startsAt)}
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-foreground">{e.title}</span>
                        <span className="block truncate text-xs text-muted-foreground">{fmtDateTime(e.startsAt)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card>
            <div className="flex items-center gap-2 border-b border-border px-6 py-4">
              <Activity className="size-4 text-muted-foreground" aria-hidden />
              <h2 className="font-display font-semibold text-foreground">Recent activity</h2>
            </div>
            {activity.length === 0 ? (
              <p className="px-6 py-8 text-sm text-muted-foreground">Changes made in the admin will be listed here.</p>
            ) : (
              <ul className="flex flex-col gap-4 px-6 py-5">
                {activity.map((a) => {
                  const Icon = entityIcon[a.entity] ?? PenSquare;
                  return (
                    <li key={a.id} className="flex gap-3 text-sm">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                        <Icon className="size-3.5" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="text-foreground">
                          <span className="font-medium">{a.user?.name.split(" ")[0] ?? "Someone"}</span> {describe(a.action, a.entity)}
                          {a.action !== "settings" && <span className="text-muted-foreground"> “{a.summary}”</span>}
                        </span>
                        <span className="block text-xs text-muted-foreground">{timeAgo(a.createdAt)}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <Card className="p-6">
            <h2 className="font-display font-semibold text-foreground">On the website</h2>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              {[
                ["People listed", peopleCount, "/admin/people"],
                ["Open jobs", openJobs, "/admin/jobs"],
                ["Images", mediaCount, "/admin/media"],
                ["Draft posts", drafts, "/admin/posts?status=DRAFT"],
              ].map(([label, n, href]) => (
                <Link key={String(label)} href={String(href)} className="rounded-xl bg-muted p-3 transition-colors hover:bg-border">
                  <span className="block text-xs text-muted-foreground">{label}</span>
                  <span className="block font-display text-xl font-bold tabular-nums text-foreground">{n}</span>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
