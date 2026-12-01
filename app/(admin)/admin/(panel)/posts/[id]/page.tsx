import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Badge, PageHeader, fmtDateTime } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { deletePost, updatePost } from "../actions";
import { postCategories, postFields } from "../config";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const post = await db.post.findUnique({ where: { id }, include: { author: { select: { name: true } } } });
  if (!post) notFound();

  const live = post.status === "PUBLISHED";
  const viewHref = live ? (post.type === "BLOG" ? `/news/blog/${post.slug}` : (post.externalUrl ?? undefined)) : undefined;

  return (
    <>
      <PageHeader
        title={post.title}
        back={{ href: "/admin/posts", label: "News & blog" }}
        description={
          <span className="inline-flex flex-wrap items-center gap-2">
            <Badge tone={live ? "green" : "gray"}>{live ? "Live" : "Draft"}</Badge>
            Last edited {fmtDateTime(post.updatedAt)}
            {post.author && ` · by ${post.author.name}`}
          </span>
        }
        actions={<DeleteButton action={deletePost.bind(null, post.id)} what={post.title} />}
      />
      <ResourceForm
        action={updatePost.bind(null, post.id)}
        fields={postFields(await postCategories())}
        justCreated={saved === "1"}
        cancelHref="/admin/posts"
        viewHref={viewHref}
        initial={{
          title: post.title,
          slug: post.slug,
          type: post.type,
          status: post.status,
          category: post.category,
          excerpt: post.excerpt,
          body: post.body ?? "",
          imageUrl: post.imageUrl ?? "",
          readingTime: post.readingTime ?? "",
          externalUrl: post.externalUrl ?? "",
        }}
      />
    </>
  );
}
