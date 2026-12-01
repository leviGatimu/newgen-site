"use server";

import { db } from "@/lib/db";
import { createRecord, deleteRecord, updateRecord } from "@/lib/admin/crud";
import type { FormState } from "@/lib/admin/form";
import { postCrud } from "./config";

export async function createPost(_prev: FormState, formData: FormData) {
  return createRecord(postCrud, formData);
}

export async function updatePost(id: string, _prev: FormState, formData: FormData) {
  // If the slug changes, the old article URL must stop serving the cached page.
  const before = await db.post.findUnique({ where: { id }, select: { slug: true } });
  return updateRecord(postCrud, id, formData, before ? [`/news/blog/${before.slug}`] : []);
}

export async function deletePost(id: string) {
  const post = await db.post.findUnique({ where: { id }, select: { title: true, slug: true } });
  await deleteRecord(postCrud, id, post?.title ?? "post", post ? [`/news/blog/${post.slug}`] : []);
}
