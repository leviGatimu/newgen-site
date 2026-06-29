import type { Person } from "@/components/brand/person-card";

/**
 * NOTE: All names below are PLACEHOLDERS — replace them, and drop in photos
 * via each person's `image` field, as staff details are confirmed. People
 * without an `image` render a branded initials card.
 */

export type Department = {
  name: string;
  people: Person[];
};

export const departments: Department[] = [
  {
    name: "Early Years & Primary",
    people: [
      { name: "Solange Mutesi", role: "Head of Primary" },
      { name: "Yvette Kamikazi", role: "Early Years Teacher" },
      { name: "Olivier Gatete", role: "Primary Teacher" },
      { name: "Liliane Mukandayisenga", role: "Primary Teacher" },
    ],
  },
  {
    name: "English & Languages",
    people: [
      { name: "Christine Uwimana", role: "Head of English & Languages" },
      { name: "Kevin Rugamba", role: "English Teacher" },
      { name: "Sandrine Ineza", role: "French Teacher" },
    ],
  },
  {
    name: "Mathematics",
    people: [
      { name: "Jean-Paul Hakizimana", role: "Head of Mathematics" },
      { name: "Brenda Mahoro", role: "Mathematics Teacher" },
      { name: "Thierry Nkurunziza", role: "Mathematics Teacher" },
    ],
  },
  {
    name: "Sciences",
    people: [
      { name: "Doreen Akimana", role: "Head of Sciences" },
      { name: "Fabrice Mugisha", role: "Physics Teacher" },
      { name: "Josiane Iradukunda", role: "Biology & Chemistry Teacher" },
    ],
  },
  {
    name: "Innovation, ICT & Computing",
    people: [
      { name: "Yves Twizeyimana", role: "Head of ICT & Computing" },
      { name: "Liliane Gasana", role: "Robotics Coach" },
      { name: "Aimable Niyibizi", role: "Software & Coding Teacher" },
      { name: "Patrick Nshuti", role: "Director of Innovation" },
    ],
  },
  {
    name: "Creative Arts & Physical Education",
    people: [
      { name: "Sonia Keza", role: "Head of Creative Arts" },
      { name: "Bosco Habineza", role: "Music Teacher" },
      { name: "Pacifique Dushime", role: "Physical Education Teacher" },
    ],
  },
];
