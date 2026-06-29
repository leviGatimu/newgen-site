import type { Person } from "@/components/brand/person-card";

/**
 * NOTE: The founder is real. All other names below are PLACEHOLDERS —
 * replace them (and drop in photos via the `image` field) as staff details
 * are confirmed. People without an `image` render a branded initials card.
 */

export const founder: Person = {
  name: "Jean-Claude Tuyisenge",
  role: "Founder & Director",
  image: "/images/founder.webp",
  bio: "Jean-Claude founded New Generation Academy so that every gifted child — not just a lucky few — would have the chance to learn, build and lead. His vision pairs Christ-centred values with world-class technology.",
};

export type LeadershipGroup = {
  heading: string;
  description?: string;
  people: Person[];
};

export const leadershipGroups: LeadershipGroup[] = [
  {
    heading: "School leadership",
    description:
      "The team responsible for academic excellence and daily life across our schools.",
    people: [
      { name: "Claudine Mukamana", role: "Principal — Primary School" },
      { name: "Eric Niyonzima", role: "Principal — Secondary School" },
      { name: "Grace Ingabire", role: "Deputy Principal, Academics (DPA)" },
      { name: "Patrick Nshuti", role: "Director of Innovation" },
    ],
  },
  {
    heading: "Operations & pastoral care",
    description:
      "The people who keep NGA running and who care for every student's wellbeing.",
    people: [
      { name: "Aline Uwase", role: "Head of Admissions" },
      { name: "Samuel Habimana", role: "Bursar & Head of Finance" },
      { name: "Diane Umutoni", role: "Dean of Students" },
      { name: "Emmanuel Bizimana", role: "School Chaplain" },
    ],
  },
];
