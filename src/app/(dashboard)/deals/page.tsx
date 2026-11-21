import { getDeals } from "@/lib/deals";
import { formatCurrency } from "@/lib/deal-stage";
import { DealsBoard } from "./deals-board";
import type { BoardDeal } from "./deal-card";
import { Kanban, TrendingUp, Trophy } from "lucide-react";

export const metadata = {
  title: "Sales Pipeline | Pipesify CRM",
};

export const dynamic = "force-dynamic";

export default async function DealsPage() {
  const deals = await getDeals();

  const cards: BoardDeal[] = deals.map((d) => ({
    id: d.id,
    title: d.title,
    value: d.value,
    stage: d.stage,
    position: d.position,
    company: d.company,
    contactName: d.contact?.name ?? null,
  }));

  // Open pipeline = everything not yet won or lost.
  const openValue = cards
    .filter((d) => d.stage !== "won" && d.stage !== "lost")
    .reduce((sum, d) => sum + d.value, 0);
  const wonValue = cards
    .filter((d) => d.stage === "won")
    .reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="flex-1 space-y-6 pt-6">
      {/* Sticky Header */}
      <header className="px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Kanban className="h-4.5 w-4.5" />
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Sales Pipeline
              </h1>
            </div>
            <p className="mt-1 text-sm text-muted">
              {cards.length} {cards.length === 1 ? "deal" : "deals"} in motion · Drag and drop cards between stages to advance deals.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Open Pipeline Stat */}
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-2.5 shadow-sm">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-accent">
                <TrendingUp className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-muted uppercase tracking-wider">
                  Open Pipeline
                </p>
                <p className="font-mono text-base font-bold text-foreground">
                  {formatCurrency(openValue)}
                </p>
              </div>
            </div>

            {/* Won Revenue Stat */}
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-2.5 shadow-sm">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
                <Trophy className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-muted uppercase tracking-wider">
                  Won Deals
                </p>
                <p className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400">
                  {formatCurrency(wonValue)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Kanban Board */}
      <DealsBoard deals={cards} />
    </div>
  );
}
