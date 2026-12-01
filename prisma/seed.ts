/**
 * Loads the content the site shipped with (content/*.ts) into the database.
 *
 *   npm run db:seed
 *
 * Idempotent by table: each table is only seeded while it is empty, so
 * re-running never duplicates rows or overwrites anything edited in the admin.
 * Placeholder content stays placeholder — it is marked as such in the source
 * files and should be replaced through the admin.
 */
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";
import { siteConfig } from "../config/site";
import { news, blog, testimonials, partnerLogos } from "../content/home";
import { upcomingEvents, pastEvents, type EventItem } from "../content/events";
import { announcements } from "../content/announcements";
import { founder, leadershipGroups } from "../content/leadership";
import { departments } from "../content/faculty";
import { openRoles } from "../content/careers";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 120);
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** "9:00 AM" on a Kigali calendar day → UTC Date. Kigali is UTC+2, no DST. */
function kigaliTime(year: number, month: number, day: number, clock: string): Date {
  const m = clock.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  let h = m ? Number(m[1]) : 9;
  const min = m ? Number(m[2]) : 0;
  const ampm = m?.[3]?.toUpperCase();
  if (ampm === "PM" && h < 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;
  return new Date(Date.UTC(year, month, day, h - 2, min));
}

function eventTimes(e: EventItem) {
  const year = Number(e.date.year);
  const month = MONTHS.indexOf(e.date.month.toUpperCase());
  const day = Number(e.date.day);
  const [start, end] = e.time.split(/[–-]/).map((t) => t.trim());
  return {
    startsAt: kigaliTime(year, month, day, start ?? "9:00 AM"),
    endsAt: end ? kigaliTime(year, month, day, end) : null,
  };
}

async function seedIfEmpty(label: string, count: () => Promise<number>, run: () => Promise<number>) {
  if ((await count()) > 0) {
    console.log(`· ${label}: already has data — skipped`);
    return;
  }
  const n = await run();
  console.log(`✓ ${label}: ${n} rows`);
}

async function main() {
  await seedIfEmpty("site settings", () => db.siteSettings.count(), async () => {
    await db.siteSettings.create({
      data: {
        id: 1,
        email: siteConfig.contact.email,
        phone: siteConfig.contact.phone,
        address: siteConfig.location.address,
        admissionsBanner: "Admissions open · 2026",
      },
    });
    return 1;
  });

  await seedIfEmpty("posts", () => db.post.count(), async () => {
    const rows = [
      ...news.map((n) => ({
        type: "NEWS" as const,
        slug: slugify(n.title),
        title: n.title,
        category: n.category,
        excerpt: n.excerpt,
        imageUrl: n.image ?? null,
        // The source used `readingTime` to carry the publication name.
        readingTime: n.readingTime ?? null,
        externalUrl: n.href,
        publishedAt: new Date(n.date),
      })),
      ...blog.map((b) => ({
        type: "BLOG" as const,
        slug: slugify(b.title),
        title: b.title,
        category: b.category,
        excerpt: b.excerpt,
        body: b.excerpt,
        imageUrl: b.image ?? null,
        readingTime: b.readingTime ?? null,
        publishedAt: new Date(b.date),
      })),
    ];
    await db.post.createMany({
      data: rows.map((r) => ({ ...r, status: "PUBLISHED" as const })),
    });
    return rows.length;
  });

  await seedIfEmpty("events", () => db.event.count(), async () => {
    const all = [...upcomingEvents, ...pastEvents];
    await db.event.createMany({
      data: all.map((e) => ({
        status: "PUBLISHED" as const,
        slug: slugify(`${e.title}-${e.date.year}-${e.date.month}-${e.date.day}`),
        title: e.title,
        category: e.category,
        location: e.location,
        linkUrl: e.href !== "/news/events" ? e.href : null,
        ...eventTimes(e),
      })),
    });
    return all.length;
  });

  await seedIfEmpty("announcements", () => db.announcement.count(), async () => {
    const now = Date.now();
    await db.announcement.createMany({
      data: announcements.map((a, i) => ({
        status: "PUBLISHED" as const,
        title: a.title,
        body: a.excerpt,
        category: a.category,
        linkUrl: a.href ?? null,
        pinned: Boolean(a.pinned),
        // Keep the source order: newest first.
        publishedAt: new Date(now - i * 60_000),
      })),
    });
    return announcements.length;
  });

  await seedIfEmpty("people", () => db.person.count(), async () => {
    const rows = [
      {
        type: "LEADERSHIP" as const,
        name: founder.name,
        role: founder.role,
        bio: founder.bio ?? null,
        imageUrl: founder.image ?? null,
        group: "Founder",
        featured: true,
        sortOrder: 0,
      },
      ...leadershipGroups.flatMap((g, gi) =>
        g.people.map((p, pi) => ({
          type: "LEADERSHIP" as const,
          name: p.name,
          role: p.role,
          group: g.heading,
          sortOrder: (gi + 1) * 100 + pi,
        })),
      ),
      ...departments.flatMap((d, di) =>
        d.people.map((p, pi) => ({
          type: "FACULTY" as const,
          name: p.name,
          role: p.role,
          group: d.name,
          sortOrder: di * 100 + pi,
        })),
      ),
    ];
    await db.person.createMany({ data: rows });
    return rows.length;
  });

  await seedIfEmpty("testimonials", () => db.testimonial.count(), async () => {
    await db.testimonial.createMany({
      data: testimonials.map((t, i) => ({ quote: t.quote, name: t.name, role: t.role, sortOrder: i })),
    });
    return testimonials.length;
  });

  await seedIfEmpty("partners", () => db.partner.count(), async () => {
    await db.partner.createMany({
      data: partnerLogos.map((logoUrl, i) => ({
        // Source logos carry no names — rename them in the admin.
        name: `Partner ${i + 1}`,
        logoUrl,
        sortOrder: i,
      })),
    });
    return partnerLogos.length;
  });

  await seedIfEmpty("jobs", () => db.job.count(), async () => {
    await db.job.createMany({
      data: openRoles.map((r, i) => ({
        title: r.title,
        type: r.type,
        location: r.location,
        summary: r.summary,
        sortOrder: i,
      })),
    });
    return openRoles.length;
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
