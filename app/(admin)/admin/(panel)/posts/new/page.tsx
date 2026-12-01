import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { createPost } from "../actions";
import { postCategories, postFields } from "../config";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  return (
    <>
      <PageHeader title="New post" back={{ href: "/admin/posts", label: "News & blog" }} />
      <ResourceForm
        action={createPost}
        fields={postFields(await postCategories())}
        initial={{ status: "DRAFT", type: "BLOG" }}
        submitLabel="Create post"
        cancelHref="/admin/posts"
      />
    </>
  );
}
