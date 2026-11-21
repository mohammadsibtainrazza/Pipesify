import Link from "next/link";
import {
  Users,
  Kanban,
  TrendingUp,
  Trophy,
  ArrowUpRight,
  Plus,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Calendar,
  Sparkles,
  PieChart,
} from "lucide-react";
import { getDashboardStats } from "@/lib/dashboard";
import { STAGE_META, formatCurrency } from "@/lib/deal-stage";
import { StatusBadge } from "@/components/status-badge";
import { getCurrentUser } from "@/lib/auth";
import { RevenueChart } from "./revenue-chart";

export const dynamic = "force-dynamic";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function formatDate() {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(new Date());
}

export default async function DashboardPage() {
  const [stats, user] = await Promise.all([
    getDashboardStats(6),
    getCurrentUser(),
  ]);

  const maxStageCount = Math.max(...stats.byStage.map((s) => s.count), 1);
  const revenueTotal = stats.revenueByMonth.reduce(
    (sum, m) => sum + m.total,
    0
  );

  return (
    <div className="flex-1 space-y-8 px-6 py-8 md:px-10 max-w-7xl">
      {/* Header / Welcome Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Pipesify Workspace</span>
            <span className="text-muted">·</span>
            <span className="text-muted font-medium flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatDate()}
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {getGreeting()}, {user?.username ?? "Sales Leader"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Turn leads into lasting relationships. Here is your pipeline health today.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/deals"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-semibold text-foreground-secondary shadow-sm transition hover:bg-surface-raised hover:text-foreground active:scale-95"
          >
            <Kanban className="h-4 w-4 text-muted" />
            <span>Pipeline Board</span>
          </Link>
          <Link
            href="/contacts/new"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg shadow-sm transition hover:bg-accent-hover active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span>New Lead</span>
          </Link>
        </div>
      </div>

      {/* 4 Primary Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total Leads */}
        <div className="group rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)] transition hover:border-accent/40 hover:shadow-[var(--shadow-card-hover)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">
              Total Leads
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-accent">
              <Users className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <p className="font-mono text-3xl font-bold tracking-tight text-foreground">
              {stats.totalContacts}
            </p>
            <Link
              href="/contacts"
              className="flex items-center gap-0.5 text-xs font-medium text-accent hover:underline"
            >
              <span>View all</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mt-1 text-xs text-muted">
            Qualified contacts in workspace
          </p>
        </div>

        {/* Active Pipeline Deals */}
        <div className="group rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)] transition hover:border-accent/40 hover:shadow-[var(--shadow-card-hover)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">
              Active Deals
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/10 text-sky-500">
              <Kanban className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <p className="font-mono text-3xl font-bold tracking-tight text-foreground">
              {stats.activeDealsCount}
            </p>
            <span className="rounded-full bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-600 dark:text-sky-400">
              Open Stages
            </span>
          </div>
          <p className="mt-1 text-xs text-muted">
            Lead, contacted & proposal
          </p>
        </div>

        {/* Pipeline Value */}
        <div className="group rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)] transition hover:border-accent/40 hover:shadow-[var(--shadow-card-hover)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">
              Pipeline Value
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-500">
              <TrendingUp className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <p className="font-mono text-3xl font-bold tracking-tight text-foreground">
              {formatCurrency(stats.pipelineValue)}
            </p>
            <span className="text-xs font-medium text-muted">
              Avg: {formatCurrency(stats.avgDealSize)}
            </span>
          </div>
          <p className="mt-1 text-xs text-muted">
            Unclosed deal opportunity
          </p>
        </div>

        {/* Won Revenue */}
        <div className="group rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)] transition hover:border-emerald-500/40 hover:shadow-[var(--shadow-card-hover)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">
              Won Revenue
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
              <Trophy className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <p className="font-mono text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
              {formatCurrency(stats.wonValue)}
            </p>
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              {stats.winRate}% Win Rate
            </span>
          </div>
          <p className="mt-1 text-xs text-muted">
            Closed revenue to date
          </p>
        </div>
      </div>

      {/* Middle Grid: Revenue Chart + Pipeline Distribution */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Revenue Chart (2 cols) */}
        <section className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] lg:col-span-2">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-foreground">
                  Revenue Velocity
                </h2>
                <span className="rounded-md bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                  Last 6 Months
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted">
                Closed won contract value by month
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-xl font-bold tracking-tight text-foreground">
                {formatCurrency(revenueTotal)}
              </p>
              <p className="text-[11px] text-muted">Period Total</p>
            </div>
          </div>
          <RevenueChart data={stats.revenueByMonth} />
        </section>

        {/* Deals by Stage (1 col) */}
        <section className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] flex flex-col justify-between">
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PieChart className="h-4 w-4 text-accent" />
                <h2 className="text-base font-bold text-foreground">
                  Pipeline Stages
                </h2>
              </div>
              <span className="rounded-full border border-border px-2 py-0.5 text-xs font-semibold text-muted">
                {stats.totalDeals} Total
              </span>
            </div>

            <ul className="space-y-4">
              {stats.byStage.map((s) => {
                const meta = STAGE_META[s.stage];
                const pct =
                  stats.totalDeals > 0
                    ? Math.round((s.count / stats.totalDeals) * 100)
                    : 0;

                return (
                  <li key={s.stage} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 font-semibold text-foreground-secondary">
                        <span className={`h-2 w-2 rounded-full ${meta.bar}`} />
                        {meta.label}
                      </span>
                      <div className="flex items-center gap-2 font-mono">
                        <span className="text-foreground font-semibold">
                          {s.count}
                        </span>
                        <span className="text-muted">({pct}%)</span>
                        <span className="text-muted">·</span>
                        <span className="text-muted">
                          {formatCurrency(s.value)}
                        </span>
                      </div>
                    </div>
                    {/* Progress track */}
                    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-raised dark:bg-surface-active">
                      <div
                        className={`h-full rounded-full ${meta.bar} transition-all duration-500`}
                        style={{
                          width: `${(s.count / maxStageCount) * 100}%`,
                        }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 border-t border-border pt-4">
            <Link
              href="/deals"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-raised/40 py-2 text-xs font-semibold text-foreground-secondary transition hover:bg-surface-raised hover:text-foreground"
            >
              <span>Manage Kanban Pipeline</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>

      {/* Bottom Grid: Recent Leads & Recent Deals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Leads */}
        <section className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-foreground">
                Recent Leads
              </h2>
              <p className="text-xs text-muted">
                Latest contacts added to your workspace
              </p>
            </div>
            <Link
              href="/contacts"
              className="flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
            >
              <span>All leads</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-border/70">
            {stats.recentContacts.length === 0 ? (
              <p className="py-8 text-center text-xs text-muted">
                No contacts found. Click &quot;New Lead&quot; to create one.
              </p>
            ) : (
              stats.recentContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center justify-between py-3 transition hover:bg-surface-raised/40 px-2 rounded-lg"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent">
                      {contact.name.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/contacts/${contact.id}/edit`}
                        className="truncate text-sm font-semibold text-foreground hover:text-accent"
                      >
                        {contact.name}
                      </Link>
                      <p className="truncate text-xs text-muted">
                        {contact.company ?? contact.email}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={contact.status} />
                </div>
              ))
            )}
          </div>
        </section>

        {/* Recent Deals */}
        <section className="rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-foreground">
                Recent Deals
              </h2>
              <p className="text-xs text-muted">
                High-priority opportunities currently in motion
              </p>
            </div>
            <Link
              href="/deals"
              className="flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
            >
              <span>Pipeline view</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-border/70">
            {stats.recentDeals.length === 0 ? (
              <p className="py-8 text-center text-xs text-muted">
                No deals in the pipeline yet.
              </p>
            ) : (
              stats.recentDeals.map((deal) => {
                const meta = STAGE_META[deal.stage as keyof typeof STAGE_META];
                return (
                  <div
                    key={deal.id}
                    className="flex items-center justify-between py-3 transition hover:bg-surface-raised/40 px-2 rounded-lg"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-raised text-muted">
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {deal.title}
                        </p>
                        <p className="truncate text-xs text-muted">
                          {deal.company ?? deal.contactName ?? "Independent deal"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm font-bold text-foreground">
                        {formatCurrency(deal.value)}
                      </p>
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${meta?.soft ?? "bg-surface-raised text-muted"}`}
                      >
                        {meta?.label ?? deal.stage}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
