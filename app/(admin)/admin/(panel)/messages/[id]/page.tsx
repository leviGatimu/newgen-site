import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Archive, ArchiveRestore, Mail, MailOpen, Phone, Reply } from "lucide-react";
import { db } from "@/lib/db";
import { Badge, Card, PageHeader, btn, fmtDateTime } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/delete-button";
import { NoteForm } from "@/components/admin/note-form";
import { deleteMessage, saveMessageNote, setMessageStatus } from "../actions";

export const metadata: Metadata = { title: "Message" };

export default async function MessagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let m = await db.contactMessage.findUnique({ where: { id } });
  if (!m) notFound();

  // Opening a new message marks it read (admin pages are never cached or prefetched-to-render).
  if (m.status === "NEW") m = await db.contactMessage.update({ where: { id }, data: { status: "READ" } });

  const replySubject = encodeURIComponent(`Re: ${m.subject ?? "Your message to New Generation Academy"}`);
  const replyBody = encodeURIComponent(`\n\n—\nOn ${fmtDateTime(m.createdAt)}, ${m.name} wrote:\n> ${m.message.split("\n").join("\n> ")}`);
  const archived = m.status === "ARCHIVED";

  return (
    <>
      <PageHeader
        title={m.subject ?? "Message"}
        back={{ href: "/admin/messages", label: "Messages" }}
        description={`Received ${fmtDateTime(m.createdAt)}`}
        actions={<DeleteButton action={deleteMessage.bind(null, m.id)} what={`the message from ${m.name}`} />}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <Card className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 border-b border-border pb-5">
            <span className="grid size-11 place-items-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
              {m.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="font-medium text-foreground">{m.name}</p>
              <p className="truncate text-sm text-muted-foreground">{m.email}</p>
            </div>
            {archived && <Badge>Archived</Badge>}
          </div>
          <p className="mt-6 whitespace-pre-wrap text-pretty leading-relaxed text-foreground">{m.message}</p>

          <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
            <a href={`mailto:${m.email}?subject=${replySubject}&body=${replyBody}`} className={btn.primary}>
              <Reply className="size-4" aria-hidden />
              Reply by email
            </a>
            <form action={setMessageStatus.bind(null, m.id, archived ? "READ" : "ARCHIVED")}>
              <button type="submit" className={btn.secondary}>
                {archived ? <ArchiveRestore className="size-4" aria-hidden /> : <Archive className="size-4" aria-hidden />}
                {archived ? "Move to inbox" : "Archive"}
              </button>
            </form>
            {!archived && (
              <form action={setMessageStatus.bind(null, m.id, "NEW")}>
                <button type="submit" className={btn.ghost}>
                  <MailOpen className="size-4" aria-hidden />
                  Mark unread
                </button>
              </form>
            )}
          </div>
        </Card>

        <div className="flex flex-col gap-6">
          <Card className="p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Contact</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 text-muted-foreground" aria-hidden />
                <a href={`mailto:${m.email}`} className="truncate text-primary hover:underline">{m.email}</a>
              </li>
              {m.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="size-4 text-muted-foreground" aria-hidden />
                  <a href={`tel:${m.phone}`} className="text-primary hover:underline">{m.phone}</a>
                </li>
              )}
            </ul>
          </Card>
          <Card className="p-6">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Team note</h2>
            <NoteForm action={saveMessageNote.bind(null, m.id)} defaultValue={m.note ?? ""} />
          </Card>
        </div>
      </div>
    </>
  );
}
