import "server-only";

import { cache } from "react";
import { db } from "@/lib/db";
import { siteConfig } from "@/config/site";
import type { EventItem, NewsItem, Testimonial } from "@/content/types";
import type { Person } from "@/components/brand/person-card";

/**
 * Everything the public site reads from the database, mapped onto the view
 * types the existing components already take — so a page swaps its import,
 * not its markup.
 *
 * Every function returns only PUBLISHED / active rows. Pages stay statically
 * prerendered; admin writes call `revalidatePublic()` (lib/revalidate.ts).
 */

const TZ = "Africa/Kigali";

const longDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: TZ,
  day: "numeric",
  month: "long",
  year: "numeric",
});
const usLongDate = new Intl.DateTimeFormat("en-US", {
  timeZone: TZ,
  month: "long",
  day: "numeric",
  year: "numeric",
});
const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: TZ,
  hour: "numeric",
  minute: "2-digit",
});
const parts = new Intl.DateTimeFormat("en-GB", {
  timeZone: TZ,
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export function formatDate(d: Date) {
  return longDate.format(d);
}

// ------------------------------------------------------------ settings ----

export type PublicSettings = {
  email: string;
  phone: string;
  address: string;
  social: { instagram?: string; facebook?: string; linkedin?: string; youtube?: string };
  admissionsBanner: string;
  admissionsOpen: boolean;
};

/** Deduped per render; falls back to config if the row was never created. */
export const getSettings = cache(async (): Promise<PublicSettings> => {
  const s = await db.siteSettings.findUnique({ where: { id: 1 } });
  return {
    email: s?.email ?? siteConfig.contact.email,
    phone: s?.phone ?? siteConfig.contact.phone,
    address: s?.address ?? siteConfig.location.address,
    social: {
      instagram: s?.instagramUrl ?? undefined,
      facebook: s?.facebookUrl ?? undefined,
      linkedin: s?.linkedinUrl ?? undefined,
      youtube: s?.youtubeUrl ?? undefined,
    },
    admissionsBanner: s?.admissionsBanner ?? "Admissions open · 2026",
    admissionsOpen: s?.admissionsOpen ?? true,
  };
});

// --------------------------------------------------------------- posts ----

const postSelect = {
  slug: true,
  title: true,
  category: true,
  excerpt: true,
  imageUrl: true,
  readingTime: true,
  externalUrl: true,
  publishedAt: true,
  type: true,
} as const;

type PostRow = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  imageUrl: string | null;
  readingTime: string | null;
  externalUrl: string | null;
  publishedAt: Date | null;
  type: "NEWS" | "BLOG";
};

function toNewsItem(p: PostRow): NewsItem {
  return {
    title: p.title,
    category: p.category,
    excerpt: p.excerpt,
    date: p.publishedAt ? usLongDate.format(p.publishedAt) : "",
    href: p.type === "NEWS" && p.externalUrl ? p.externalUrl : `/news/blog/${p.slug}`,
    image: p.imageUrl ?? undefined,
    readingTime: p.readingTime ?? undefined,
  };
}

/** Outside press coverage (links out), newest first. */
export const getPress = cache(async (limit?: number): Promise<NewsItem[]> => {
  const rows = await db.post.findMany({
    where: { type: "NEWS", status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: limit,
    select: postSelect,
  });
  return rows.map(toNewsItem);
});

/** In-house blog posts, newest first. */
export const getBlogPosts = cache(async (limit?: number): Promise<NewsItem[]> => {
  const rows = await db.post.findMany({
    where: { type: "BLOG", status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: limit,
    select: postSelect,
  });
  return rows.map(toNewsItem);
});

export async function getBlogPost(slug: string) {
  const post = await db.post.findFirst({
    where: { slug, type: "BLOG", status: "PUBLISHED" },
    select: { ...postSelect, body: true, author: { select: { name: true } } },
  });
  if (!post) return null;
  return {
    ...toNewsItem(post),
    body: post.body ?? "",
    author: post.author?.name ?? null,
  };
}

export async function getBlogSlugs() {
  const rows = await db.post.findMany({
    where: { type: "BLOG", status: "PUBLISHED" },
    select: { slug: true },
  });
  return rows.map((r) => r.slug);
}

// -------------------------------------------------------------- events ----

function toEventItem(e: {
  title: string;
  category: string;
  location: string;
  startsAt: Date;
  endsAt: Date | null;
  linkUrl: string | null;
}): EventItem {
  const p = Object.fromEntries(parts.formatToParts(e.startsAt).map((x) => [x.type, x.value]));
  const time = e.endsAt
    ? `${clock.format(e.startsAt)} – ${clock.format(e.endsAt)}`
    : clock.format(e.startsAt);
  return {
    title: e.title,
    category: e.category,
    location: e.location,
    date: { day: p.day ?? "", month: (p.month ?? "").toUpperCase(), year: p.year ?? "" },
    time,
    href: e.linkUrl || "/news/events",
  };
}

/**
 * Upcoming = not yet finished. A statically rendered page computes this at
 * render time, so event pages revalidate hourly as well as on edit.
 */
export const getEvents = cache(async () => {
  const now = new Date();
  const rows = await db.event.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { startsAt: "asc" },
  });
  const upcoming = rows.filter((e) => (e.endsAt ?? e.startsAt) >= now);
  const past = rows.filter((e) => (e.endsAt ?? e.startsAt) < now).reverse();
  return { upcoming: upcoming.map(toEventItem), past: past.map(toEventItem) };
});

// -------------------------------------------------------- announcements ----

export type PublicAnnouncement = {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  href?: string;
  pinned: boolean;
};

export const getAnnouncements = cache(async (): Promise<PublicAnnouncement[]> => {
  const rows = await db.announcement.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ pinned: "desc" }, { publishedAt: "desc" }],
  });
  return rows.map((a) => ({
    title: a.title,
    date: a.publishedAt ? formatDate(a.publishedAt) : "",
    category: a.category,
    excerpt: a.body,
    href: a.linkUrl ?? undefined,
    pinned: a.pinned,
  }));
});

// -------------------------------------------------------------- people ----

function toPerson(p: { name: string; role: string; bio: string | null; imageUrl: string | null }): Person {
  return { name: p.name, role: p.role, bio: p.bio ?? undefined, image: p.imageUrl ?? undefined };
}

/** Groups people by `group`, preserving sortOrder within and across groups. */
function groupPeople<T extends { group: string }>(rows: T[]) {
  const map = new Map<string, T[]>();
  for (const r of rows) {
    const key = r.group || "Team";
    map.set(key, [...(map.get(key) ?? []), r]);
  }
  return [...map.entries()];
}

export const getLeadership = cache(async () => {
  const rows = await db.person.findMany({
    where: { type: "LEADERSHIP", isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  const featured = rows.find((r) => r.featured);
  const rest = rows.filter((r) => r !== featured);
  return {
    founder: featured ? toPerson(featured) : null,
    groups: groupPeople(rest).map(([heading, people]) => ({
      heading,
      people: people.map(toPerson),
    })),
  };
});

export const getFaculty = cache(async () => {
  const rows = await db.person.findMany({
    where: { type: "FACULTY", isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  return groupPeople(rows).map(([name, people]) => ({ name, people: people.map(toPerson) }));
});

// ------------------------------------------------- testimonials, partners ----

export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  const rows = await db.testimonial.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });
  return rows.map((t) => ({ quote: t.quote, name: t.name, role: t.role, image: t.imageUrl ?? undefined }));
});

export const getPartnerLogos = cache(async (): Promise<string[]> => {
  const rows = await db.partner.findMany({
    where: { isActive: true, logoUrl: { not: null } },
    orderBy: { sortOrder: "asc" },
    select: { logoUrl: true },
  });
  return rows.map((p) => p.logoUrl as string);
});

// ---------------------------------------------------------------- jobs ----

export const getOpenJobs = cache(async () => {
  const rows = await db.job.findMany({
    where: { status: "OPEN" },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return rows.map((j) => ({
    title: j.title,
    type: j.type,
    location: j.location,
    summary: j.summary,
    details: j.details ?? undefined,
  }));
});
