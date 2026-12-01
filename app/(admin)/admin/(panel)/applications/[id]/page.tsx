import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, Phone, Reply } from "lucide-react";
import { db } from "@/lib/db";
import { Badge, Card, PageHeader, btn, fmtDate, fmtDateTime } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/delete-button";
import { NoteForm } from "@/components/admin/note-form";
import { cn } from "@/lib/utils";
import { deleteApplication, saveApplicationNote, setApplicationStatus } from "../actions";
import { APPLICATION_STATUSES, statusMeta } from "../status";

export const metadata: Metadata = { title: "Application" };

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-4 py-3 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-foreground">{children}</dd>
    </div>
  );
}

function age(dob: Date) {
  return Math.floor((Date.now() - dob.getTime()) / (365.25 * 24 * 3600 * 1000));
}

export default async function ApplicationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = await db.application.findUnique({ where: { id } });
  if (!a) notFound();

  // Opening a new application moves it into review.
  if (a.status === "NEW") {
    await db.application.update({ where: { id }, data: { status: "IN_REVIEW" } });
    a.status = "IN_REVIEW";
  }

  const subject = encodeURIComponent(`Your application to New Generation Academy — ${a.studentName}`);

  return (
    <>
      <PageHeader
        title={a.studentName}
        back={{ href: "/admin/applications", label: "Applications" }}
        description={
          <span className="inline-flex flex-wrap items-center gap-2">
            <Badge tone={statusMeta[a.status].tone}>{statusMeta[a.status].label}</Badge>
            Applying for {a.yearGroup} · received {fmtDateTime(a.createdAt)}
          </span>
        }
        actions={<DeleteButton action={deleteApplication.bind(null, a.id)} what={`the application for ${a.studentName}`} />}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="flex flex-col gap-6">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Student</h2>
            <dl className="mt-2 divide-y divide-border">
              <Row label="Name">{a.studentName}</Row>
              <Row label="Date of birth">{a.dateOfBirth ? `${fmtDate(a.dateOfBirth)} (age ${age(a.dateOfBirth)})` : "—"}</Row>
              <Row label="Applying for">{a.yearGroup}</Row>
              <Row label="Current school">{a.currentSchool ?? "—"}</Row>
            </dl>

            <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Parent or guardian</h2>
            <dl className="mt-2 divide-y divide-border">
              <Row label="Name">{a.parentName}</Row>
              <Row label="Email">
                <a href={`mailto:${a.parentEmail}`} className="text-primary hover:underline">{a.parentEmail}</a>
              </Row>
              <Row label="Phone">
                <a href={`tel:${a.parentPhone}`} className="text-primary hover:underline">{a.parentPhone}</a>
              </Row>
            </dl>

            {a.notes && (
              <>
                <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">From the family</h2>
                <p className="mt-3 whitespace-pre-wrap rounded-xl bg-muted p-4 text-sm leading-relaxed text-foreground">{a.notes}</p>
              </>
            )}

            <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
              <a href={`mailto:${a.parentEmail}?subject=${subject}`} className={btn.primary}>
                <Reply className="size-4" aria-hidden />
                Email the family
              </a>
              <a href={`tel:${a.parentPhone}`} className={btn.secondary}>
                <Phone className="size-4" aria-hidden />
                Call
              </a>
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card className="p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Decision</h2>
            <div className="mt-4 flex flex-col gap-2">
              {APPLICATION_STATUSES.filter((s) => s !== "NEW").map((s) => {
                const on = a.status === s;
                return (
                  <form key={s} action={setApplicationStatus.bind(null, a.id, s)}>
                    <button
                      type="submit"
                      aria-pressed={on}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm transition-colors",
                        on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-border-strong hover:bg-muted",
                      )}
                    >
                      {statusMeta[s].label}
                      {on && <span className="text-xs opacity-80">Current</span>}
                    </button>
                  </form>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Changing the status doesn&rsquo;t email the family — use “Email the family” to let them know.
            </p>
          </Card>
          <Card className="p-6">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Assessment notes</h2>
            <NoteForm
              action={saveApplicationNote.bind(null, a.id)}
              defaultValue={a.staffNote ?? ""}
              placeholder="Interview notes, assessment results, visit date… Staff only."
            />
          </Card>
          <Card className="p-6 text-sm text-muted-foreground">
            <Mail className="mb-2 size-4" aria-hidden />
            Families are told on the form that admissions will contact them within two working days.
          </Card>
        </div>
      </div>
    </>
  );
}
