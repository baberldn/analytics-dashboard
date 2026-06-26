"use client"

import { DollarSign, Users, ShoppingBag, Percent } from "lucide-react"
import StatCard from "@/components/StatCard"
import AreaChartCard from "@/components/charts/AreaChartCard"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import { overviewMetrics, overviewSeries } from "@/lib/data"

const ACTIVITY = [
  { msg: "New enterprise order · $12,840", time: "just now", color: "#0d7377" },
  { msg: "User milestone: 50K signups", time: "2m ago", color: "#c9973e" },
  { msg: "Churn alert: 3 Pro accounts", time: "7m ago", color: "#c2526b" },
  { msg: "Campaign CTR spike +18%", time: "14m ago", color: "#c9973e" },
  { msg: "Stripe payout confirmed", time: "31m ago", color: "#0d7377" },
  { msg: "Server response < 120ms", time: "1h ago", color: "#0d7377" },
  { msg: "Weekly MRR report ready", time: "2h ago", color: "#a78bfa" },
]

export default function Overview() {
  const live = useRealtimeData(overviewMetrics, 2500, 0.006)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Revenue" value={live.revenue} change={8.4} format="compact" icon={DollarSign} accentColor="#0d7377" />
        <StatCard label="Active Users" value={live.users} change={12.1} format="number" icon={Users} accentColor="#c9973e" />
        <StatCard label="Orders Today" value={live.orders} change={5.3} format="number" icon={ShoppingBag} accentColor="#0a0a0a" />
        <StatCard label="Conversion Rate" value={live.conversion} change={-1.2} format="percent" decimals={2} icon={Percent} accentColor="#c2526b" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <AreaChartCard
            title="Revenue vs Users — 30d"
            subtitle="Normalized trend across both metrics"
            data={overviewSeries}
            color1="#0d7377"
            color2="#c9973e"
            name1="Revenue"
            name2="Users"
            prefix="$"
            showSecondary
            height={240}
          />
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[13px] font-semibold tracking-tight" style={{ color: "#0a0a0a" }}>
              Live Activity
            </h3>
            <div className="flex items-center gap-1.5 text-[11px]" style={{ color: "#0d7377" }}>
              <div className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: "#0d7377" }} />
              Live
            </div>
          </div>
          <div className="space-y-3.5">
            {ACTIVITY.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: a.color }} />
                <div>
                  <p className="text-[12px] leading-snug" style={{ color: "#374151" }}>{a.msg}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: "#a8a29e" }}>{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Web", pct: 58, color: "#0a0a0a" },
          { label: "Mobile iOS", pct: 24, color: "#0d7377" },
          { label: "Mobile Android", pct: 13, color: "#c9973e" },
          { label: "API / B2B", pct: 5, color: "#c2526b" },
        ].map(({ label, pct, color }) => (
          <div key={label} className="card p-4">
            <p className="text-[11px] mb-1.5" style={{ color: "#a8a29e" }}>{label}</p>
            <p className="text-[20px] font-semibold tracking-tight mb-2.5" style={{ color: "#0a0a0a" }}>
              {pct}%
            </p>
            <div className="h-1 rounded-full overflow-hidden" style={{ background: "#f0ede8" }}>
              <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
