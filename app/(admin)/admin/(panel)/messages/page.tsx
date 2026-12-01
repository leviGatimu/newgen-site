import type { Metadata } from "next";
import Link from "next/link";
import { Inbox } from "lucide-react";
import { db } from "@/lib/db";
import { Card, EmptyState, FilterTabs, Flash, PageHeader, timeAgo } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Messages" };

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ box?: string; deleted?: string }>;
}) {
  const sp = await searchParams;
  const archived = sp.box === "archived";
  const [messages, counts] = await Promise.all([
    db.contactMessage.findMany({
      where: archived ? { status: "ARCHIVED" } : { status: { in: ["NEW", "READ"] } },
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    db.contactMessage.groupBy({ by: ["status"], _count: true }),
  ]);
  const count = (s: string) => counts.find((c) => c.status === s)?._count ?? 0;

  return (
    <>
      <PageHeader title="Messages" description="Enquiries sent through the contact form on the website." />
      <Flash deleted={sp.deleted === "1"} />
      <FilterTabs
        active={archived ? "archived" : "inbox"}
        tabs={[
          { label: "Inbox", href: "/admin/messages", value: "inbox", count: count("NEW") + count("READ") },
          { label: "Archived", href: "/admin/messages?box=archived", value: "archived", count: count("ARCHIVED") },
        ]}
      />
      <Card className="overflow-hidden">
        {messages.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title={archived ? "Nothing archived" : "Inbox zero"}
            description={archived ? undefined : "New messages from the website's contact form appear here."}
          />
        ) : (
          <ul className="divide-y divide-border">
            {messages.map((m) => {
              const unread = m.status === "NEW";
              return (
                <li key={m.id}>
                  <Link href={`/admin/messages/${m.id}`} className="flex gap-4 px-5 py-4 transition-colors hover:bg-muted/60">
                    <span className={cn("mt-2 size-2 shrink-0 rounded-full", unread ? "bg-gold-500" : "bg-transparent")} aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-4">
                        <span className={cn("truncate text-sm", unread ? "font-semibold text-foreground" : "text-foreground")}>{m.name}</span>
                        <span className="shrink-0 text-xs text-muted-foreground">{timeAgo(m.createdAt)}</span>
                      </span>
                      <span className={cn("block truncate text-sm", unread ? "font-medium text-foreground" : "text-muted-foreground")}>
                        {m.subject ?? "No subject"}
                      </span>
                      <span className="block truncate text-sm text-muted-foreground">{m.message}</span>
                    </span>
                    {unread && <span className="sr-only">Unread</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </>
  );
}
