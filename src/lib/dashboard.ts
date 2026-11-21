import { prisma } from "@/lib/prisma";
import { DEAL_STAGES, type DealStage } from "@/lib/deal-stage";

const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export type StageSummary = {
  stage: DealStage;
  count: number;
  value: number;
};

export type MonthRevenue = {
  key: string; // YYYY-MM
  label: string; // e.g. "Mar"
  total: number;
};

export type DashboardStats = {
  totalContacts: number;
  totalDeals: number;
  activeDealsCount: number;
  byStage: StageSummary[];
  pipelineValue: number; // open stages only (lead/contacted/proposal)
  wonValue: number;
  lostValue: number;
  winRate: number; // 0 to 100 %
  avgDealSize: number;
  revenueByMonth: MonthRevenue[];
  recentContacts: Array<{
    id: string;
    name: string;
    email: string;
    company: string | null;
    status: string;
    createdAt: Date;
  }>;
  recentDeals: Array<{
    id: string;
    title: string;
    value: number;
    stage: string;
    company: string | null;
    contactName: string | null;
    createdAt: Date;
  }>;
};

const OPEN_STAGES: DealStage[] = ["lead", "contacted", "proposal"];

export async function getDashboardStats(months = 6): Promise<DashboardStats> {
  const [totalContacts, grouped, wonDeals, recentContacts, recentDealsRaw] =
    await Promise.all([
      prisma.contact.count(),
      prisma.deal.groupBy({
        by: ["stage"],
        _count: { _all: true },
        _sum: { value: true },
      }),
      prisma.deal.findMany({
        where: { stage: "won", closedAt: { not: null } },
        select: { value: true, closedAt: true },
      }),
      prisma.contact.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          email: true,
          company: true,
          status: true,
          createdAt: true,
        },
      }),
      prisma.deal.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { contact: { select: { name: true } } },
      }),
    ]);

  const groupMap = new Map(grouped.map((g) => [g.stage, g]));
  const byStage: StageSummary[] = DEAL_STAGES.map((stage) => {
    const g = groupMap.get(stage);
    return {
      stage,
      count: g?._count._all ?? 0,
      value: g?._sum.value ?? 0,
    };
  });

  const valueOf = (s: DealStage) =>
    byStage.find((b) => b.stage === s)?.value ?? 0;
  const countOf = (s: DealStage) =>
    byStage.find((b) => b.stage === s)?.count ?? 0;

  const pipelineValue = OPEN_STAGES.reduce((sum, s) => sum + valueOf(s), 0);
  const activeDealsCount = OPEN_STAGES.reduce((sum, s) => sum + countOf(s), 0);
  const wonValue = valueOf("won");
  const wonCount = countOf("won");
  const lostValue = valueOf("lost");
  const lostCount = countOf("lost");
  const totalDeals = byStage.reduce((sum, b) => sum + b.count, 0);

  const closedDealsCount = wonCount + lostCount;
  const winRate =
    closedDealsCount > 0 ? Math.round((wonCount / closedDealsCount) * 100) : 0;
  const totalValue = pipelineValue + wonValue;
  const avgDealSize = totalDeals > 0 ? Math.round(totalValue / totalDeals) : 0;

  // Build the last `months` monthly buckets ending with the current month.
  const now = new Date();
  const buckets: MonthRevenue[] = [];
  const indexByKey = new Map<string, number>();
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    indexByKey.set(key, buckets.length);
    buckets.push({ key, label: MONTH_LABELS[d.getMonth()], total: 0 });
  }

  for (const deal of wonDeals) {
    if (!deal.closedAt) continue;
    const d = deal.closedAt;
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const idx = indexByKey.get(key);
    if (idx !== undefined) buckets[idx].total += deal.value;
  }

  const recentDeals = recentDealsRaw.map((d) => ({
    id: d.id,
    title: d.title,
    value: d.value,
    stage: d.stage,
    company: d.company,
    contactName: d.contact?.name ?? null,
    createdAt: d.createdAt,
  }));

  return {
    totalContacts,
    totalDeals,
    activeDealsCount,
    byStage,
    pipelineValue,
    wonValue,
    lostValue,
    winRate,
    avgDealSize,
    revenueByMonth: buckets,
    recentContacts,
    recentDeals,
  };
}
