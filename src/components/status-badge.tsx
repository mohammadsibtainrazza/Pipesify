import { isContactStatus, STATUS_META } from "@/lib/contact-status";

export function StatusBadge({ status }: { status: string }) {
  const meta = isContactStatus(status)
    ? STATUS_META[status]
    : {
        label: status,
        dot: "bg-zinc-400",
        pill: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20",
      };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${meta.pill}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
      {meta.label}
    </span>
  );
}
