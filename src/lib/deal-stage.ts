// SQLite has no enum support, so a deal's stage is a String constrained to these
// values at the application layer. Order here defines the left-to-right order of
// the Kanban columns.
export const DEAL_STAGES = [
  "lead",
  "contacted",
  "proposal",
  "won",
  "lost",
] as const;

export type DealStage = (typeof DEAL_STAGES)[number];

export const DEFAULT_STAGE: DealStage = "lead";

export function isDealStage(value: unknown): value is DealStage {
  return (
    typeof value === "string" &&
    (DEAL_STAGES as readonly string[]).includes(value)
  );
}

export type StageMeta = {
  label: string;
  accent: string; // text color
  bar: string; // column top indicator
  soft: string; // chip / pill styling
  border: string; // card accent border
};

export const STAGE_META: Record<DealStage, StageMeta> = {
  lead: {
    label: "Lead",
    accent: "text-amber-600 dark:text-amber-400",
    bar: "bg-amber-500",
    soft: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20",
    border: "border-l-amber-500",
  },
  contacted: {
    label: "Contacted",
    accent: "text-sky-600 dark:text-sky-400",
    bar: "bg-sky-500",
    soft: "bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20",
    border: "border-l-sky-500",
  },
  proposal: {
    label: "Proposal",
    accent: "text-indigo-600 dark:text-indigo-400",
    bar: "bg-indigo-500",
    soft: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-500/20",
    border: "border-l-indigo-500",
  },
  won: {
    label: "Won",
    accent: "text-emerald-600 dark:text-emerald-400",
    bar: "bg-emerald-500",
    soft: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20",
    border: "border-l-emerald-500",
  },
  lost: {
    label: "Lost",
    accent: "text-rose-600 dark:text-rose-400",
    bar: "bg-rose-500",
    soft: "bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20",
    border: "border-l-rose-500",
  },
};

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
