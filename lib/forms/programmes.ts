/** Stages and programmes offered on the online application form. */
export const PROGRAMMES = [
  "Nursery",
  "Primary",
  "Lower Secondary",
  "Upper Secondary (IGCSE)",
  "Coding Academy (Senior 4–6)",
  "Sciences (Senior 4–6)",
  "Not sure yet",
] as const;

export type Programme = (typeof PROGRAMMES)[number];
