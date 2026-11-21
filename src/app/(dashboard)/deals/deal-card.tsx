"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Building2, User, GripVertical } from "lucide-react";
import { formatCurrency, STAGE_META, type DealStage } from "@/lib/deal-stage";

export type BoardDeal = {
  id: string;
  title: string;
  value: number;
  stage: string;
  position: number;
  company: string | null;
  contactName: string | null;
};

/** Static presentation, reused by the sortable card and the drag overlay. */
export function DealCard({
  deal,
  dragging,
  overlay,
}: {
  deal: BoardDeal;
  dragging?: boolean;
  overlay?: boolean;
}) {
  const meta = STAGE_META[deal.stage as DealStage];
  const borderClass = meta?.border ?? "border-l-indigo-500";

  return (
    <div
      className={`group relative rounded-xl border border-border border-l-4 ${borderClass} bg-surface p-4 select-none transition-all ${
        overlay
          ? "rotate-2 scale-105 cursor-grabbing shadow-2xl ring-2 ring-accent/40"
          : "cursor-grab shadow-[var(--shadow-card)] hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] active:cursor-grabbing active:scale-[0.99]"
      } ${dragging ? "opacity-30" : ""}`}
    >
      {/* Top Header: Title + Drag Grip Hint */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-bold text-foreground leading-snug tracking-tight">
          {deal.title}
        </h3>
        <GripVertical className="h-4 w-4 shrink-0 text-muted/40 transition-colors group-hover:text-muted" />
      </div>

      {/* Value */}
      <div className="mt-2.5 flex items-baseline justify-between">
        <span className="font-mono text-base font-bold text-foreground tracking-tight">
          {formatCurrency(deal.value)}
        </span>
      </div>

      {/* Metadata: Contact and Company */}
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/60 pt-2.5 text-xs text-muted">
        {deal.company && (
          <div className="flex items-center gap-1 rounded-md bg-surface-raised px-2 py-0.5 font-medium text-foreground-secondary">
            <Building2 className="h-3 w-3 shrink-0 text-muted" />
            <span className="truncate max-w-[110px]">{deal.company}</span>
          </div>
        )}

        {deal.contactName && (
          <div className="flex items-center gap-1 text-muted">
            <User className="h-3 w-3 shrink-0" />
            <span className="truncate max-w-[100px]">{deal.contactName}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function SortableDealCard({ deal }: { deal: BoardDeal }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: deal.id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      {...attributes}
      {...listeners}
    >
      <DealCard deal={deal} dragging={isDragging} />
    </div>
  );
}
