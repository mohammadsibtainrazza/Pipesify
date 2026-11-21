import { getDashboardStats } from "@/lib/dashboard";
import { formatCurrency, STAGE_META } from "@/lib/deal-stage";
import {
  BarChart3,
  TrendingUp,
  Percent,
  CheckCircle,
  XCircle,
  Layers,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export const metadata = {
  title: "Pipeline Analytics | Pipesify CRM",
};

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const stats = await getDashboardStats(6);

  const totalClosed =
    (stats.byStage.find((s) => s.stage === "won")?.count ?? 0) +
    (stats.byStage.find((s) => s.stage === "lost")?.count ?? 0);
  const wonCount = stats.byStage.find((s) => s.stage === "won")?.count ?? 0;
  const lostCount = stats.byStage.find((s) => s.stage === "lost")?.count ?? 0;
  const lossRate =
    totalClosed > 0 ? Math.round((lostCount / totalClosed) * 100) : 0;

  return (
    <div className="flex-1 space-y-8 px-6 py-8 md:px-10 max-w-7xl">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <BarChart3 className="h-4.5 w-4.5" />
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Pipeline Analytics
          </h1>
        </div>
        <p className="mt-1 text-sm text-muted">
          Deep conversion metrics, stage velocities, and revenue realization across your workspace.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Win Rate */}
        <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">
              Win Rate
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
              <Percent className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            {stats.winRate}%
          </p>
          <p className="mt-1 text-xs text-muted">
            {wonCount} won of {totalClosed} closed opportunities
          </p>
        </div>

        {/* Avg Deal Size */}
        <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">
              Avg Deal Size
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-accent">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-foreground">
            {formatCurrency(stats.avgDealSize)}
          </p>
          <p className="mt-1 text-xs text-muted">
            Average across all pipeline opportunities
          </p>
        </div>

        {/* Open Pipeline Volume */}
        <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">
              Open Volume
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-500">
              <Layers className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-foreground">
            {stats.activeDealsCount} Deals
          </p>
          <p className="mt-1 text-xs text-muted">
            {formatCurrency(stats.pipelineValue)} active in flight
          </p>
        </div>

        {/* Loss Ratio */}
        <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">
              Loss Rate
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500">
              <XCircle className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-rose-600 dark:text-rose-400">
            {lossRate}%
          </p>
          <p className="mt-1 text-xs text-muted">
            {lostCount} lost deals marked
          </p>
        </div>
      </div>

      {/* Stage Conversion Funnel */}
      <section className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
        <h2 className="text-base font-bold text-foreground">
          Sales Pipeline Funnel
        </h2>
        <p className="text-xs text-muted mt-0.5 mb-6">
          Distribution and aggregate dollar value progression by stage
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
          {stats.byStage.map((stage, idx) => {
            const meta = STAGE_META[stage.stage];
            return (
              <div
                key={stage.stage}
                className="relative flex flex-col justify-between rounded-xl border border-border bg-surface-raised/40 p-4 transition hover:bg-surface-raised"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${meta.soft}`}
                    >
                      Step {idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-muted">
                      {stage.count} {stage.count === 1 ? "deal" : "deals"}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-foreground">
                    {meta.label}
                  </h3>
                </div>

                <div className="mt-4 border-t border-border/70 pt-3">
                  <p className="font-mono text-sm font-bold text-foreground">
                    {formatCurrency(stage.value)}
                  </p>
                  <p className="text-[10px] text-muted mt-0.5">Stage Value</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Performance Summary Banner */}
      <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
        <ShieldCheck className="h-6 w-6 text-accent shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-bold text-foreground">
            Pipeline Health: Strong & Operational
          </p>
          <p className="text-xs text-muted">
            All leads are tracked in real time with active SQLite synchronization. Deal movements automatically revalidate stats.
          </p>
        </div>
      </div>
    </div>
  );
}
