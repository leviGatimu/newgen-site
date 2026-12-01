import type { BadgeTone } from "@/components/admin/ui";

export const APPLICATION_STATUSES = ["NEW", "IN_REVIEW", "ACCEPTED", "WAITLISTED", "REJECTED"] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const statusMeta: Record<ApplicationStatus, { label: string; tone: BadgeTone }> = {
  NEW: { label: "New", tone: "gold" },
  IN_REVIEW: { label: "In review", tone: "blue" },
  ACCEPTED: { label: "Accepted", tone: "green" },
  WAITLISTED: { label: "Waitlisted", tone: "gray" },
  REJECTED: { label: "Not offered", tone: "red" },
};
