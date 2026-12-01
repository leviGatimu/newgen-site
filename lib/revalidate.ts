import "server-only";

import { revalidatePath } from "next/cache";

/**
 * Which public pages show which kind of content. Admin actions call
 * `revalidatePublic(entity)` after a write so the statically prerendered
 * pages that display it are regenerated on their next request.
 *
 * Keep this in sync when a page starts (or stops) reading an entity — it is
 * the one place that knows the mapping.
 */
const PAGES = {
  post: ["/", "/news", "/news/blog", "/news/press", "/codingacademy"],
  event: ["/news/events"],
  announcement: ["/news/announcements"],
  person: ["/about/leadership", "/about/faculty"],
  testimonial: ["/"],
  partner: ["/", "/codingacademy"],
  job: ["/about/careers"],
} as const;

export type PublicEntity = keyof typeof PAGES | "settings";

export function revalidatePublic(entity: PublicEntity, extra: string[] = []) {
  if (entity === "settings") {
    // Contact details and the admissions banner appear in the footer and CTA
    // of every page — regenerate the whole public layout.
    revalidatePath("/", "layout");
    return;
  }
  // `extra` carries the item's own URLs (e.g. /news/blog/<slug>, and the old
  // slug's URL after a rename). If that URL was requested before the post went
  // live, a 404 is cached for it; revalidating the exact path clears it, so the
  // article appears immediately (covered by the admin end-to-end test).
  for (const path of [...PAGES[entity], ...extra]) revalidatePath(path);
}
