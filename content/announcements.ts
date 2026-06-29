/**
 * Announcements & notices shown on /news/announcements.
 *
 * NOTE: Only the pinned Coding Academy intake is a real, verifiable item.
 * Everything else below is clearly illustrative placeholder copy — generic
 * dates only, no fabricated precise figures.
 */
export type Announcement = {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  href?: string;
  pinned?: boolean;
};

export const announcements: Announcement[] = [
  {
    title: "2026–2027 Coding Academy intake is now open",
    date: "Admissions open",
    category: "Admissions",
    pinned: true,
    excerpt:
      "Limited seats available for the NGA Coding Academy — software programming & embedded systems, post O-Level, in Rugando, Kigali (50 seats).",
    href: "https://coding.nga.ac.rw",
  },
  {
    title: "Term dates reminder for the current academic year",
    date: "Term 2024/25",
    category: "Calendar",
    excerpt:
      "A quick reminder of opening and closing dates for the term. Please check the school calendar for the full schedule before planning travel. (Illustrative notice.)",
  },
  {
    title: "Parent portal launch",
    date: "Coming soon",
    category: "Families",
    excerpt:
      "We are preparing a new parent portal where families will be able to follow progress, messages and notices in one place. More details to follow. (Illustrative notice.)",
  },
  {
    title: "Scholarship application window",
    date: "This term",
    category: "Admissions",
    excerpt:
      "Information about an upcoming scholarship window for eligible students will be shared with families through the usual school channels. (Illustrative notice.)",
  },
  {
    title: "School calendar update",
    date: "Term 2024/25",
    category: "Calendar",
    excerpt:
      "Minor adjustments have been made to a few dates on the school calendar. Please review the latest version for the most up-to-date schedule. (Illustrative notice.)",
  },
  {
    title: "Public holiday notice",
    date: "Upcoming",
    category: "Notice",
    excerpt:
      "The school will be closed for an upcoming public holiday. Normal activities resume the following school day. (Illustrative notice.)",
  },
];
