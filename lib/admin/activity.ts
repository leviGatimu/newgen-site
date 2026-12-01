import "server-only";

import { db } from "@/lib/db";

/**
 * Append-only "who changed what" feed shown on the dashboard. Logging must
 * never break the write it describes, so failures are swallowed.
 */
export async function logActivity(entry: {
  userId: string;
  action: "created" | "updated" | "deleted" | "status" | "uploaded" | "settings";
  entity: string;
  entityId?: string | null;
  summary: string;
}) {
  await db.activityLog
    .create({
      data: {
        userId: entry.userId,
        action: entry.action,
        entity: entry.entity,
        entityId: entry.entityId ?? null,
        summary: entry.summary.slice(0, 300),
      },
    })
    .catch(() => {});
}
