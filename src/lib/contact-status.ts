// SQLite has no enum support, so contact status is a String constrained to
// these values at the application layer.
export const CONTACT_STATUSES = ["lead", "active", "customer", "churned"] as const;

export type ContactStatus = (typeof CONTACT_STATUSES)[number];

export const DEFAULT_STATUS: ContactStatus = "lead";

export function isContactStatus(value: unknown): value is ContactStatus {
  return (
    typeof value === "string" &&
    (CONTACT_STATUSES as readonly string[]).includes(value)
  );
}

export type StatusMeta = {
  label: string;
  dot: string;
  pill: string;
};

export const STATUS_META: Record<ContactStatus, StatusMeta> = {
  lead: {
    label: "Lead",
    dot: "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]",
    pill: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20",
  },
  active: {
    label: "Active",
    dot: "bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]",
    pill: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-500/20",
  },
  customer: {
    label: "Customer",
    dot: "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]",
    pill: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20",
  },
  churned: {
    label: "Churned",
    dot: "bg-zinc-400",
    pill: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20",
  },
};
