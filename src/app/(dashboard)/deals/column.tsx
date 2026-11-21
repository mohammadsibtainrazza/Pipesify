"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { STAGE_META, formatCurrency, type DealStage } from "@/lib/deal-stage";
import { SortableDealCard, type BoardDeal } from "./deal-card";

export function Column({
  stage,
  deals,
}: {
  stage: DealStage;
  deals: BoardDeal[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });
  const meta = STAGE_META[stage];
  const total = deals.reduce((sum, d) => sum + d.value, 0);

  return (
    <section className="flex w-80 shrink-0 flex-col">
      {/* Column Header */}
      <div className="mb-3 rounded-xl border border-border bg-surface p-3.5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${meta.bar}`} />
            <h2 className="text-sm font-bold text-foreground">
              {meta.label}
            </h2>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-semibold ${meta.soft}`}
            >
              {deals.length}
            </span>
          </div>

          <span className="font-mono text-xs font-bold text-foreground-secondary">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      {/* Drop area */}
      <div
        ref={setNodeRef}
        className={`flex min-h-[500px] flex-1 flex-col gap-3 rounded-2xl border-2 border-dashed p-2.5 transition-all duration-200 ${
          isOver
            ? "border-accent bg-accent/5 ring-4 ring-accent/10"
            : "border-border/60 bg-surface-raised/30 dark:bg-surface-raised/20"
        }`}
      >
        <SortableContext
          items={deals.map((d) => d.id)}
          strategy={verticalListSortingStrategy}
        >
          {deals.map((deal) => (
            <SortableDealCard key={deal.id} deal={deal} />
          ))}
        </SortableContext>

        {deals.length === 0 && (
          <div className="flex flex-1 flex-col items-center justify-center py-12 text-center text-xs text-muted">
            <p className="font-medium">No deals in this stage</p>
            <p className="text-[11px] text-muted/70 mt-0.5">Drop a deal card here</p>
          </div>
        )}
      </div>
    </section>
  );
}
