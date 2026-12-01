import { z } from "zod";
import { db } from "@/lib/db";
import type { CrudConfig } from "@/lib/admin/crud";
import type { FieldDef } from "@/components/admin/resource-form";
import { imageField, optionalText, requiredText, slugField } from "@/lib/admin/form";

export const postSchema = z
  .object({
    title: requiredText("Title", 200),
    slug: slugField,
    type: z.enum(["NEWS", "BLOG"]),
    status: z.enum(["DRAFT", "PUBLISHED"]),
    category: requiredText("Category", 80),
    excerpt: requiredText("Summary", 500),
    body: optionalText(50_000),
    imageUrl: imageField,
    readingTime: optionalText(60),
    externalUrl: z
      .preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.string().trim().url("Enter a full URL including https://").optional())
      .transform((v) => v ?? null),
  })
  .refine((d) => d.type !== "NEWS" || Boolean(d.externalUrl), {
    message: "Press items link to the original article — add its URL.",
    path: ["externalUrl"],
  });

export const postCrud: CrudConfig<typeof postSchema> = {
  entity: "post",
  basePath: "/admin/posts",
  model: db.post,
  schema: postSchema,
  publicEntity: "post",
  label: (d) => d.title,
  itemPaths: (d) => (d.type === "BLOG" ? [`/news/blog/${d.slug}`] : []),
  async toData(d, { userId, id }) {
    // Stamp the publish date the first time a post goes live; keep it after.
    const current = id ? await db.post.findUnique({ where: { id }, select: { publishedAt: true } }) : null;
    return {
      ...d,
      ...(id ? {} : { authorId: userId }),
      publishedAt: d.status === "PUBLISHED" ? (current?.publishedAt ?? new Date()) : null,
    };
  },
};

export function postFields(categories: string[]): FieldDef[] {
  return [
    { name: "title", label: "Title", kind: "text", required: true },
    { name: "slug", label: "URL slug", kind: "slug", slugFrom: "title", hint: "Blog posts live at /news/blog/<slug>." },
    { name: "excerpt", label: "Summary", kind: "textarea", rows: 3, required: true, hint: "One or two sentences shown on cards and in search results." },
    {
      name: "body",
      label: "Article",
      kind: "richtext",
      hint: "For blog posts. Leave a blank line between paragraphs. Start a line with “## ” for a subheading.",
    },
    {
      name: "status",
      label: "Status",
      kind: "select",
      side: true,
      options: [
        { value: "DRAFT", label: "Draft — hidden from the site" },
        { value: "PUBLISHED", label: "Published — live on the site" },
      ],
    },
    {
      name: "type",
      label: "Type",
      kind: "select",
      side: true,
      options: [
        { value: "BLOG", label: "Blog — written by NGA" },
        { value: "NEWS", label: "Press — links to an outside article" },
      ],
    },
    { name: "category", label: "Category", kind: "text", side: true, required: true, suggestions: categories },
    { name: "imageUrl", label: "Cover image", kind: "image", side: true },
    { name: "externalUrl", label: "Article URL (press only)", kind: "url", side: true, placeholder: "https://www.newtimes.co.rw/…" },
    { name: "readingTime", label: "Reading time / publication", kind: "text", side: true, placeholder: "5 min read · or · The New Times" },
  ];
}

export async function postCategories() {
  const rows = await db.post.findMany({ distinct: ["category"], select: { category: true }, orderBy: { category: "asc" } });
  return rows.map((r) => r.category);
}
