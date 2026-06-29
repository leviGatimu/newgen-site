/**
 * Open positions at New Generation Academy.
 *
 * NOTE: These roles are PLACEHOLDERS — generic, realistic openings kept here
 * so they're easy to edit. Update, add or remove entries as real vacancies
 * open. The `subject` is prefilled into the application mailto link.
 */

export type OpenRole = {
  title: string;
  type: string;
  location: string;
  /** One-line summary of the role. */
  summary: string;
};

export const openRoles: OpenRole[] = [
  {
    title: "Secondary Mathematics Teacher",
    type: "Full-time",
    location: "Rugando, Kigali",
    summary:
      "Teach Cambridge Lower Secondary and IGCSE mathematics to small, motivated classes.",
  },
  {
    title: "Robotics & Coding Instructor",
    type: "Full-time",
    location: "Rugando, Kigali",
    summary:
      "Lead hands-on robotics, AI and software lessons across year groups in our modern labs.",
  },
  {
    title: "Early Years Teacher",
    type: "Full-time",
    location: "Rugando, Kigali",
    summary:
      "Nurture our youngest learners with play-based, Christ-centred foundations for school.",
  },
  {
    title: "Science Teacher (Physics / Chemistry)",
    type: "Full-time",
    location: "Rugando, Kigali",
    summary:
      "Deliver inquiry-led Cambridge science with practical lab work and real-world projects.",
  },
  {
    title: "Admissions Officer",
    type: "Full-time",
    location: "Rugando, Kigali",
    summary:
      "Welcome prospective families, guide them through enrolment and represent NGA with warmth.",
  },
];
