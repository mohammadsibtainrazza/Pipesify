import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, UserCheck } from "lucide-react";
import { getContact } from "@/lib/contacts";
import { ContactForm } from "../../contact-form";

export const metadata = {
  title: "Edit Lead | Pipesify CRM",
};

export default async function EditContactPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const contact = await getContact(id);

  if (!contact) notFound();

  return (
    <div className="flex-1 space-y-6 px-6 py-8 md:px-10 max-w-4xl">
      {/* Breadcrumb Header */}
      <div>
        <Link
          href="/contacts"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Leads</span>
        </Link>
        <div className="mt-3 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <UserCheck className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Edit Lead — {contact.name}
            </h1>
            <p className="mt-0.5 text-xs text-muted">
              Update prospect details, contact info, and relationship status.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] md:p-8">
        <ContactForm contact={contact} />
      </div>
    </div>
  );
}
