// content/events.ts
//
// PLACEHOLDER CONTENT — illustrative only.
// These events are generic, plausible examples so the Events page renders with
// real-looking data. Edit freely: swap titles, dates, times, locations and
// links for the school's actual calendar before going live.
// Dates are indicative — none are confirmed.

/**
 * Local mirror of `EventItem` in content/types.ts.
 * Kept here so this file owns its own shape.
 */
export type EventItem = {
  title: string;
  date: { day: string; month: string; year: string };
  time: string;
  location: string;
  category: string;
  href: string;
};

/** Upcoming events — placeholders. Replace with the confirmed calendar. */
export const upcomingEvents: EventItem[] = [
  {
    title: "Open Day — meet our teachers and tour the campus",
    date: { day: "12", month: "JUL", year: "2026" },
    time: "9:00 AM – 1:00 PM",
    location: "Main Campus, Rugando, Kigali",
    category: "Admissions",
    href: "/admissions/visit",
  },
  {
    title: "Innovation Showcase Evening",
    date: { day: "25", month: "JUL", year: "2026" },
    time: "5:30 PM – 8:00 PM",
    location: "Innovation Hub, Main Campus",
    category: "Technology",
    href: "/news/events",
  },
  {
    title: "Parent–Teacher Conference",
    date: { day: "08", month: "AUG", year: "2026" },
    time: "8:30 AM – 4:00 PM",
    location: "Main Campus, Rugando, Kigali",
    category: "Community",
    href: "/news/events",
  },
  {
    title: "Robotics Demo Day",
    date: { day: "19", month: "SEP", year: "2026" },
    time: "10:00 AM – 2:00 PM",
    location: "Robotics Maker Lab, Main Campus",
    category: "Robotics",
    href: "/news/events",
  },
  {
    title: "Sports Day",
    date: { day: "03", month: "OCT", year: "2026" },
    time: "8:00 AM – 3:00 PM",
    location: "Sports Field, Main Campus",
    category: "Whole school",
    href: "/news/events",
  },
  {
    title: "Carol Service",
    date: { day: "11", month: "DEC", year: "2026" },
    time: "6:00 PM – 7:30 PM",
    location: "Auditorium, Main Campus",
    category: "Faith & community",
    href: "/news/events",
  },
];

/** Past events — placeholders, optional. Replace or remove as needed. */
export const pastEvents: EventItem[] = [
  {
    title: "Term 2 Welcome Assembly",
    date: { day: "14", month: "APR", year: "2026" },
    time: "8:30 AM – 9:30 AM",
    location: "Auditorium, Main Campus",
    category: "Whole school",
    href: "/news/events",
  },
  {
    title: "Cambridge Curriculum Information Evening",
    date: { day: "05", month: "MAR", year: "2026" },
    time: "5:30 PM – 7:00 PM",
    location: "Main Campus, Rugando, Kigali",
    category: "Academics",
    href: "/news/events",
  },
];
