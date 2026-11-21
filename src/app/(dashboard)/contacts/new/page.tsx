import Link from "next/link";
import { ArrowLeft, UserPlus } from "lucide-react";
import { ContactForm } from "../contact-form";

export const metadata = {
  title: "New Lead | Pipesify CRM",
};

export default function NewContactPage() {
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
            <UserPlus className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Create New Lead
            </h1>
            <p className="mt-0.5 text-xs text-muted">
              Add a qualified lead to your Pipesify workspace and set their pipeline status.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] md:p-8">
        <ContactForm />
      </div>
    </div>
  );
}
