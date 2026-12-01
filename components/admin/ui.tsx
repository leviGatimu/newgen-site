import Link from "next/link";
import { ChevronLeft, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Shared admin primitives. Server-safe (no client state). */

export const btn = {
  primary:
    "inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy-900 disabled:opacity-60",
  secondary:
    "inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted disabled:opacity-60",
  ghost:
    "inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
  danger:
    "inline-flex h-10 items-center justify-center gap-2 rounded-full bg-error px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60",
};

export function PageHeader({
  title,
  description,
  back,
  actions,
}: {
  title: string;
  description?: React.ReactNode;
  back?: { href: string; label: string };
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      {back && (
        <Link
          href={back.href}
          className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="size-4" aria-hidden />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">{title}</h1>
          {description && <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-2xl border border-border bg-surface", className)}>{children}</div>;
}

const tones = {
  green: "bg-success/12 text-success",
  gray: "bg-muted text-muted-foreground",
  gold: "bg-gold-100 text-gold-700",
  blue: "bg-navy-100 text-navy-800",
  red: "bg-error/12 text-error",
} as const;

export type BadgeTone = keyof typeof tones;

export function Badge({ tone = "gray", children }: { tone?: BadgeTone; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide", tones[tone])}>
      {children}
    </span>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
        <Icon className="size-5" aria-hidden />
      </span>
      <p className="mt-4 font-display font-semibold text-foreground">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Pill tabs driven by a query parameter. */
export function FilterTabs({
  tabs,
  active,
}: {
  tabs: { label: string; href: string; value?: string; count?: number }[];
  active?: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap gap-2">
      {tabs.map((t) => {
        const on = t.value === active;
        return (
          <Link
            key={t.label}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm transition-colors",
              on ? "bg-primary font-medium text-primary-foreground" : "border border-border bg-surface text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
            {t.count !== undefined && (
              <span className={cn("rounded-full px-1.5 text-xs tabular-nums", on ? "bg-white/15" : "bg-muted")}>{t.count}</span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

/** One-line banner from ?saved=1 / ?deleted=1 redirects. */
export function Flash({ saved, deleted }: { saved?: boolean; deleted?: boolean }) {
  if (!saved && !deleted) return null;
  return (
    <p role="status" className="mb-6 rounded-xl bg-success/12 px-4 py-3 text-sm font-medium text-success">
      {saved ? "Saved." : "Deleted."}
    </p>
  );
}

const dateTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Kigali",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});
const dateOnly = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Kigali",
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function fmtDateTime(d: Date | null | undefined) {
  return d ? dateTime.format(d) : "—";
}
export function fmtDate(d: Date | null | undefined) {
  return d ? dateOnly.format(d) : "—";
}

/** "3 min ago", "yesterday", or a date. */
export function timeAgo(d: Date) {
  const s = Math.round((Date.now() - d.getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const days = Math.round(h / 24);
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  return fmtDate(d);
}

export type Column<T> = {
  header: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
};

/** Plain, responsive table. Each row links via `href`. */
export function DataTable<T>({
  rows,
  columns,
  rowKey,
  href,
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  href?: (row: T) => string;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[40rem] text-left text-sm">
        <thead className="border-b border-border text-xs text-muted-foreground">
          <tr>
            {columns.map((c) => (
              <th key={c.header} scope="col" className={cn("px-5 py-3 font-medium", c.className)}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={rowKey(row)} className="group relative transition-colors hover:bg-muted/60">
              {columns.map((c, i) => (
                <td key={c.header} className={cn("px-5 py-3.5 align-middle", c.className)}>
                  {i === 0 && href ? (
                    <Link href={href(row)} className="font-medium text-foreground after:absolute after:inset-0 hover:text-primary">
                      {c.cell(row)}
                    </Link>
                  ) : (
                    c.cell(row)
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
