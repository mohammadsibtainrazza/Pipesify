import Link from "next/link";
import { Plus } from "lucide-react";
import { getContacts } from "@/lib/contacts";
import { LeadsTable } from "./leads-table";

export const dynamic = "force-dynamic";

export default async function ContactsPage() {
  const contacts = await getContacts();

  return (
    <div className="flex-1 space-y-6 px-6 py-8 md:px-10 max-w-7xl">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Leads & Contacts
          </h1>
          <p className="mt-1 text-sm text-muted">
            Manage your relationship database, prospect statuses, and contact details.
          </p>
        </div>

        <Link
          href="/contacts/new"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg shadow-sm transition hover:bg-accent-hover active:scale-95"
        >
          <Plus className="h-4 w-4" />
          <span>New Lead</span>
        </Link>
      </div>

      {/* Leads Table with search, status filters & company filter */}
      <LeadsTable contacts={contacts} />
    </div>
  );
}
