"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/deal-stage";
import type { MonthRevenue } from "@/lib/dashboard";

export function RevenueChart({ data }: { data: MonthRevenue[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.total), 1);
  const ceiling = niceCeiling(max);

  // Find highest month
  const peakMonth = data.reduce(
    (maxM, m) => (m.total > maxM.total ? m : maxM),
    data[0] || { total: 0, label: "" }
  );

  return (
    <div className="w-full">
      <div className="flex">
        {/* Y-axis labels */}
        <div className="flex w-14 flex-col justify-between pr-3 text-right text-[11px] font-medium text-muted tabular-nums">
          <span>{compact(ceiling)}</span>
          <span>{compact(ceiling * 0.75)}</span>
          <span>{compact(ceiling * 0.5)}</span>
          <span>{compact(ceiling * 0.25)}</span>
          <span>$0</span>
        </div>

        {/* Plot area */}
        <div className="relative flex-1">
          {/* Subtle horizontal gridlines */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-px w-full border-t border-dashed border-border/80"
              />
            ))}
          </div>

          {/* Bar track container */}
          <div className="relative flex h-52 items-end gap-3 sm:gap-5 px-2">
            {data.map((m, i) => {
              const pct = (m.total / ceiling) * 100;
              const isHovered = hovered === i;
              const isPeak = m.total > 0 && m.key === peakMonth.key;

              return (
                <div
                  key={m.key}
                  className="group relative flex h-full flex-1 flex-col items-center justify-end"
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Floating Tooltip */}
                  <div
                    className={`pointer-events-none absolute -top-2 z-20 -translate-y-full rounded-lg border border-border bg-surface px-3 py-1.5 shadow-xl transition-all duration-150 ${
                      isHovered
                        ? "scale-100 opacity-100"
                        : "scale-95 opacity-0"
                    }`}
                  >
                    <p className="text-[10px] font-semibold text-muted uppercase tracking-wider">
                      {m.label} Revenue
                    </p>
                    <p className="font-mono text-xs font-bold text-foreground">
                      {formatCurrency(m.total)}
                    </p>
                  </div>

                  {/* Top indicator dot for peak month */}
                  {isPeak && !isHovered && (
                    <div className="mb-1.5 h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  )}

                  {/* Bar */}
                  <div className="relative w-full max-w-10 flex flex-col justify-end">
                    <div
                      className={`w-full rounded-t-md transition-all duration-300 ease-out ${
                        m.total === 0
                          ? "bg-surface-raised dark:bg-surface-active"
                          : isHovered
                            ? "bg-gradient-to-t from-indigo-600 via-indigo-500 to-violet-500 shadow-md ring-2 ring-accent/30"
                            : "bg-gradient-to-t from-indigo-500/80 to-indigo-400 hover:from-indigo-600 hover:to-indigo-500"
                      }`}
                      style={{
                        height: `${Math.max(pct, m.total === 0 ? 3 : 6)}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* X axis labels */}
      <div className="mt-3 flex pl-14">
        <div className="flex flex-1 gap-3 sm:gap-5 px-2">
          {data.map((m, i) => (
            <div key={m.key} className="flex-1 text-center">
              <span
                className={`text-xs font-medium transition-colors ${
                  hovered === i
                    ? "font-semibold text-accent"
                    : "text-muted"
                }`}
              >
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function niceCeiling(max: number): number {
  if (max <= 0) return 10000;
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  return Math.ceil(max / pow) * pow;
}

function compact(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1000) return `$${Math.round(value / 1000)}k`;
  return `$${Math.round(value)}`;
}
