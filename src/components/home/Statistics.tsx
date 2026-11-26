"use client";

import { useState, useSyncExternalStore } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { BarChart3, TrendingUp, Table2 } from "lucide-react";
import { EXCHANGE_HISTORY, EXCHANGE_TOTALS } from "@/lib/data/statistics";

type ChartView = "bar" | "trend" | "table";

interface TooltipPayloadItem {
  name?: string;
  value?: number;
  color?: string;
  dataKey?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

function ExchangeTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const outgoing = payload.find((p) => p.dataKey === "outgoing")?.value ?? 0;
  const incoming = payload.find((p) => p.dataKey === "incoming")?.value ?? 0;
  const total = outgoing + incoming;

  return (
    <div className="bg-white border border-border shadow-lg px-4 py-3 rounded-sm text-xs min-w-[170px]">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted pb-2 mb-2 border-b border-border">
        Academic Year {label}
      </p>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="w-2.5 h-2.5 rounded-xs bg-primary inline-block" />
            Outgoing
          </span>
          <span className="font-semibold text-navy tabular-nums">{outgoing}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="w-2.5 h-2.5 rounded-xs bg-incoming inline-block" />
            Incoming
          </span>
          <span className="font-semibold text-navy tabular-nums">{incoming}</span>
        </div>
        <div className="pt-1.5 mt-1.5 border-t border-border flex items-center justify-between gap-4 font-semibold text-navy">
          <span>Total</span>
          <span className="tabular-nums">{total}</span>
        </div>
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};

export function Statistics() {
  const [view, setView] = useState<ChartView>("bar");
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <section
      id="impact"
      className="bg-surface-subtle border-y border-border py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 space-y-12 lg:space-y-14">
        {/* Header + Totals Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              03 / Statistics &amp; Impact
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] font-semibold tracking-[-0.015em] text-navy">
              A decade of global opportunities.
            </h2>
            <p className="text-base text-muted leading-relaxed max-w-xl">
              Twelve academic cycles of incoming and outgoing technical internships recorded by
              IAESTE LC JECRC between 2013–14 and 2024–25.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white border border-border rounded-sm grid grid-cols-3 divide-x divide-border">
              <div className="p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Total Internships
                </p>
                <p className="mt-2 font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-navy tabular-nums">
                  {EXCHANGE_TOTALS.total}
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-xs bg-primary inline-block" />
                  Outgoing
                </p>
                <p className="mt-2 font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-primary tabular-nums">
                  {EXCHANGE_TOTALS.outgoing}
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-xs bg-incoming inline-block" />
                  Incoming
                </p>
                <p className="mt-2 font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-incoming tabular-nums">
                  {EXCHANGE_TOTALS.incoming}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Chart Container */}
        <div className="bg-white border border-border rounded-sm p-5 sm:p-8 space-y-6">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <span className="inline-flex items-center gap-2 font-medium text-navy">
                <span className="w-3 h-3 rounded-xs bg-primary inline-block" />
                Outgoing Students (91)
              </span>
              <span className="inline-flex items-center gap-2 font-medium text-navy">
                <span className="w-3 h-3 rounded-xs bg-incoming inline-block" />
                Incoming Interns (129)
              </span>
            </div>

            <div
              role="group"
              aria-label="Chart display mode"
              className="inline-flex self-start sm:self-auto border border-border rounded-sm p-1 bg-surface-subtle"
            >
              <button
                type="button"
                onClick={() => setView("bar")}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xs transition-colors ${
                  view === "bar"
                    ? "bg-white text-navy shadow-xs border border-border/80"
                    : "text-muted hover:text-navy"
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Annual Bars
              </button>
              <button
                type="button"
                onClick={() => setView("trend")}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xs transition-colors ${
                  view === "trend"
                    ? "bg-white text-navy shadow-xs border border-border/80"
                    : "text-muted hover:text-navy"
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                Trend View
              </button>
              <button
                type="button"
                onClick={() => setView("table")}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xs transition-colors ${
                  view === "table"
                    ? "bg-white text-navy shadow-xs border border-border/80"
                    : "text-muted hover:text-navy"
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                Table
              </button>
            </div>
          </div>

          {/* Chart or Table */}
          {view === "table" ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-wider text-muted">
                    <th className="py-3 pr-4">Academic Year</th>
                    <th className="py-3 px-4 text-right">Outgoing</th>
                    <th className="py-3 px-4 text-right">Incoming</th>
                    <th className="py-3 pl-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {EXCHANGE_HISTORY.map((row) => (
                    <tr key={row.year} className="hover:bg-surface-subtle/60 transition-colors">
                      <td className="py-3 pr-4 text-navy font-medium tabular-nums">{row.year}</td>
                      <td className="py-3 px-4 text-right font-medium text-primary tabular-nums">
                        {row.outgoing}
                      </td>
                      <td className="py-3 px-4 text-right font-medium text-incoming tabular-nums">
                        {row.incoming}
                      </td>
                      <td className="py-3 pl-4 text-right font-semibold text-navy tabular-nums">
                        {row.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-navy/20 bg-surface-subtle/60 font-semibold">
                    <td className="py-3.5 pr-4 text-navy">Total (2013–25)</td>
                    <td className="py-3.5 px-4 text-right text-primary tabular-nums">
                      {EXCHANGE_TOTALS.outgoing}
                    </td>
                    <td className="py-3.5 px-4 text-right text-incoming tabular-nums">
                      {EXCHANGE_TOTALS.incoming}
                    </td>
                    <td className="py-3.5 pl-4 text-right text-navy tabular-nums">
                      {EXCHANGE_TOTALS.total}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          ) : (
            <div className="h-[320px] sm:h-[390px] w-full">
              {!mounted ? (
                <div className="h-full w-full bg-surface-subtle/50 animate-pulse rounded-sm" />
              ) : view === "bar" ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={EXCHANGE_HISTORY}
                    margin={{ top: 12, right: 12, left: -16, bottom: 12 }}
                    barGap={4}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E9F0" />
                    <XAxis
                      dataKey="year"
                      tick={{ fill: "#64748B", fontSize: 11 }}
                      tickLine={false}
                      axisLine={{ stroke: "#E2E9F0" }}
                      interval={0}
                      angle={-35}
                      textAnchor="end"
                      height={54}
                    />
                    <YAxis
                      tick={{ fill: "#64748B", fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip
                      content={<ExchangeTooltip />}
                      cursor={{ fill: "#F5F8FB" }}
                    />
                    <Bar
                      dataKey="outgoing"
                      name="Outgoing"
                      fill="#0878B9"
                      radius={[2, 2, 0, 0]}
                      maxBarSize={24}
                    />
                    <Bar
                      dataKey="incoming"
                      name="Incoming"
                      fill="#D97706"
                      radius={[2, 2, 0, 0]}
                      maxBarSize={24}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={EXCHANGE_HISTORY}
                    margin={{ top: 12, right: 12, left: -16, bottom: 12 }}
                  >
                    <defs>
                      <linearGradient id="outgoingFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0878B9" stopOpacity={0.22} />
                        <stop offset="95%" stopColor="#0878B9" stopOpacity={0.01} />
                      </linearGradient>
                      <linearGradient id="incomingFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D97706" stopOpacity={0.18} />
                        <stop offset="95%" stopColor="#D97706" stopOpacity={0.01} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E9F0" />
                    <XAxis
                      dataKey="year"
                      tick={{ fill: "#64748B", fontSize: 11 }}
                      tickLine={false}
                      axisLine={{ stroke: "#E2E9F0" }}
                      interval={0}
                      angle={-35}
                      textAnchor="end"
                      height={54}
                    />
                    <YAxis
                      tick={{ fill: "#64748B", fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip content={<ExchangeTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="outgoing"
                      name="Outgoing"
                      stroke="#0878B9"
                      strokeWidth={2.25}
                      fill="url(#outgoingFill)"
                      activeDot={{ r: 5, fill: "#0878B9", stroke: "#FFFFFF", strokeWidth: 2 }}
                    />
                    <Area
                      type="monotone"
                      dataKey="incoming"
                      name="Incoming"
                      stroke="#D97706"
                      strokeWidth={2.25}
                      fill="url(#incomingFill)"
                      activeDot={{ r: 5, fill: "#D97706", stroke: "#FFFFFF", strokeWidth: 2 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
