import "server-only";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { z } from "zod";
import { Prisma } from "@/lib/generated/prisma/client";
import { revalidatePublic, type PublicEntity } from "@/lib/revalidate";
import { logActivity } from "./activity";
import { requireUser } from "./guard";
import { toFieldErrors, type FormState } from "./form";

/**
 * The shared create / update / delete flow behind every content section.
 * Each section's `actions.ts` stays a thin "use server" file of exported
 * functions that call these with its own schema and Prisma delegate.
 *
 * Flow: auth → validate → write → activity log → revalidate admin + public
 * pages → redirect (create) or "saved" state (update).
 */

// Minimal structural view of a Prisma model delegate.
type Delegate = {
  create(args: { data: never }): Promise<{ id: string }>;
  update(args: { where: { id: string }; data: never }): Promise<{ id: string }>;
  delete(args: { where: { id: string } }): Promise<unknown>;
};

export type CrudConfig<S extends z.ZodType> = {
  /** Activity-log noun, e.g. "event". */
  entity: string;
  /** Admin list route, e.g. "/admin/events". */
  basePath: string;
  model: unknown;
  schema: S;
  /** Public pages to refresh after a write. */
  publicEntity: PublicEntity;
  /** Human label for the activity feed. */
  label: (data: z.output<S>) => string;
  /** Exact public paths for one item, e.g. a blog article URL. */
  itemPaths?: (data: z.output<S>) => string[];
  /** Map validated input to Prisma data (stamp dates, derive fields…). */
  toData?: (data: z.output<S>, ctx: { userId: string; id?: string }) => Promise<object> | object;
};

/** Turn a unique-constraint violation into a friendly field error. */
function uniqueError(e: unknown): FormState | null {
  if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
    const target = (e.meta?.target as string[] | string | undefined) ?? "slug";
    const field = Array.isArray(target) ? target[0] : String(target).split("_").at(-2) ?? "slug";
    return { fieldErrors: { [field ?? "slug"]: "That value is already in use — choose another." } };
  }
  return null;
}

function delegate(model: unknown) {
  return model as Delegate;
}

export async function createRecord<S extends z.ZodType>(
  cfg: CrudConfig<S>,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const parsed = cfg.schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) };

  let id: string;
  try {
    const data = cfg.toData ? await cfg.toData(parsed.data, { userId: user.id }) : parsed.data;
    ({ id } = await delegate(cfg.model).create({ data: data as never }));
  } catch (e) {
    const friendly = uniqueError(e);
    if (friendly) return friendly;
    throw e;
  }

  await logActivity({ userId: user.id, action: "created", entity: cfg.entity, entityId: id, summary: cfg.label(parsed.data) });
  revalidatePath(cfg.basePath);
  revalidatePublic(cfg.publicEntity, cfg.itemPaths?.(parsed.data));
  redirect(`${cfg.basePath}/${id}?saved=1`);
}

export async function updateRecord<S extends z.ZodType>(
  cfg: CrudConfig<S>,
  id: string,
  formData: FormData,
  /** Paths the item lived at before this edit (e.g. the old slug's URL). */
  previousPaths: string[] = [],
): Promise<FormState> {
  const user = await requireUser();
  const parsed = cfg.schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) };

  try {
    const data = cfg.toData ? await cfg.toData(parsed.data, { userId: user.id, id }) : parsed.data;
    await delegate(cfg.model).update({ where: { id }, data: data as never });
  } catch (e) {
    const friendly = uniqueError(e);
    if (friendly) return friendly;
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
      return { error: "This item no longer exists — it may have been deleted by someone else." };
    }
    throw e;
  }

  await logActivity({ userId: user.id, action: "updated", entity: cfg.entity, entityId: id, summary: cfg.label(parsed.data) });
  revalidatePath(cfg.basePath);
  revalidatePath(`${cfg.basePath}/${id}`);
  revalidatePublic(cfg.publicEntity, [...previousPaths, ...(cfg.itemPaths?.(parsed.data) ?? [])]);
  return { saved: Date.now() };
}

export async function deleteRecord(
  cfg: Pick<CrudConfig<z.ZodType>, "entity" | "basePath" | "model" | "publicEntity">,
  id: string,
  summary: string,
  /** The item's own public paths, so they stop being served. */
  itemPaths: string[] = [],
): Promise<void> {
  const user = await requireUser();
  await delegate(cfg.model)
    .delete({ where: { id } })
    .catch((e: unknown) => {
      // Already gone is the outcome we wanted.
      if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025")) throw e;
    });
  await logActivity({ userId: user.id, action: "deleted", entity: cfg.entity, entityId: id, summary });
  revalidatePath(cfg.basePath);
  revalidatePublic(cfg.publicEntity, itemPaths);
  redirect(`${cfg.basePath}?deleted=1`);
}
