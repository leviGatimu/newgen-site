import type { Metadata } from "next";
import { getSettings } from "@/lib/data/public";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm, type FieldDef } from "@/components/admin/resource-form";
import { updateSettings } from "./actions";

export const metadata: Metadata = { title: "Site settings" };

const fields: FieldDef[] = [
  { name: "email", label: "School email", kind: "email", required: true, hint: "Shown in the footer, contact page and every “Email us” button." },
  { name: "phone", label: "Phone", kind: "text", required: true },
  { name: "address", label: "Address", kind: "text", required: true },
  { name: "instagramUrl", label: "Instagram", kind: "url", placeholder: "https://instagram.com/…" },
  { name: "facebookUrl", label: "Facebook", kind: "url", placeholder: "https://facebook.com/…" },
  { name: "linkedinUrl", label: "LinkedIn", kind: "url", placeholder: "https://linkedin.com/company/…" },
  { name: "youtubeUrl", label: "YouTube", kind: "url", placeholder: "https://youtube.com/@…" },
  {
    name: "admissionsOpen",
    label: "Accept online applications",
    kind: "checkbox",
    side: true,
    hint: "When off, the form on /admissions/apply is replaced by a “closed” message.",
  },
  { name: "admissionsBanner", label: "Admissions banner", kind: "text", required: true, side: true, hint: "The small label above every closing call-to-action, e.g. “Admissions open · 2027”." },
];

export default async function SettingsPage() {
  const s = await getSettings();
  return (
    <>
      <PageHeader
        title="Site settings"
        description="Contact details and switches used across the whole website. Social icons only appear for networks with a link."
      />
      <ResourceForm
        action={updateSettings}
        fields={fields}
        cancelHref="/admin"
        submitLabel="Save settings"
        initial={{
          email: s.email,
          phone: s.phone,
          address: s.address,
          instagramUrl: s.social.instagram ?? "",
          facebookUrl: s.social.facebook ?? "",
          linkedinUrl: s.social.linkedin ?? "",
          youtubeUrl: s.social.youtube ?? "",
          admissionsBanner: s.admissionsBanner,
          admissionsOpen: s.admissionsOpen,
        }}
      />
    </>
  );
}
