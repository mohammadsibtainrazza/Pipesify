"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  User,
  Mail,
  Phone,
  Building2,
  Tag,
  FileText,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  createContact,
  updateContact,
  type ContactFormState,
} from "./actions";
import { CONTACT_STATUSES, STATUS_META } from "@/lib/contact-status";
import type { Contact } from "@/generated/prisma/client";

const initialState: ContactFormState = {};

const fieldClass =
  "w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground transition placeholder:text-muted focus:border-accent focus:bg-surface focus:outline-none focus:ring-1 focus:ring-accent";

const labelClass =
  "mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground-secondary";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div className="mt-1.5 flex items-center gap-1 text-xs font-medium text-danger">
      <AlertCircle className="h-3.5 w-3.5" />
      <span>{message}</span>
    </div>
  );
}

export function ContactForm({ contact }: { contact?: Contact }) {
  const action = contact
    ? updateContact.bind(null, contact.id)
    : createContact;
  const [state, formAction, pending] = useActionState(action, initialState);

  const v = state.values;

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label htmlFor="name" className={labelClass}>
            <User className="h-3.5 w-3.5 text-muted" />
            <span>Full Name</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoFocus
            placeholder="e.g. Sarah Jenkins"
            defaultValue={v?.name ?? contact?.name ?? ""}
            className={fieldClass}
          />
          <FieldError message={state.errors?.name} />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className={labelClass}>
            <Mail className="h-3.5 w-3.5 text-muted" />
            <span>Email Address</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="sarah@company.com"
            defaultValue={v?.email ?? contact?.email ?? ""}
            className={fieldClass}
          />
          <FieldError message={state.errors?.email} />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className={labelClass}>
            <Phone className="h-3.5 w-3.5 text-muted" />
            <span>Phone</span>
            <span className="font-normal text-muted">· Optional</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+1 (555) 019-2834"
            defaultValue={v?.phone ?? contact?.phone ?? ""}
            className={`${fieldClass} font-mono text-[13px]`}
          />
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" className={labelClass}>
            <Building2 className="h-3.5 w-3.5 text-muted" />
            <span>Company</span>
            <span className="font-normal text-muted">· Optional</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Apex Global"
            defaultValue={v?.company ?? contact?.company ?? ""}
            className={fieldClass}
          />
        </div>

        {/* Status */}
        <div>
          <label htmlFor="status" className={labelClass}>
            <Tag className="h-3.5 w-3.5 text-muted" />
            <span>Lead Status</span>
          </label>
          <select
            id="status"
            name="status"
            defaultValue={v?.status ?? contact?.status ?? "lead"}
            className={fieldClass}
          >
            {CONTACT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_META[s].label}
              </option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div className="sm:col-span-2">
          <label htmlFor="notes" className={labelClass}>
            <FileText className="h-3.5 w-3.5 text-muted" />
            <span>Relationship Notes</span>
            <span className="font-normal text-muted">· Optional</span>
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            placeholder="Context, pain points, next steps, meeting notes…"
            defaultValue={v?.notes ?? contact?.notes ?? ""}
            className={`${fieldClass} resize-y`}
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-border pt-5">
        <Link
          href="/contacts"
          className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground-secondary transition hover:bg-surface-raised hover:text-foreground"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-accent-fg shadow-sm transition hover:bg-accent-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Saving…</span>
            </>
          ) : (
            <span>{contact ? "Save Changes" : "Create Lead"}</span>
          )}
        </button>
      </div>
    </form>
  );
}
