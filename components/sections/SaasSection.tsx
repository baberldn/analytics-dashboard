"use client"

import { DollarSign, Users, TrendingDown, Star } from "lucide-react"
import StatCard from "@/components/StatCard"
import AreaChartCard from "@/components/charts/AreaChartCard"
import DonutChartCard from "@/components/charts/DonutChartCard"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import { saasMetrics, mrrSeries, userGrowthSeries, subscriptionTiers } from "@/lib/data"

const featureUsage = [
  { feature: "Dashboard", dau: 6_842, pct: 81 },
  { feature: "Reports", dau: 5_124, pct: 61 },
  { feature: "API Access", dau: 3_287, pct: 39 },
  { feature: "Integrations", dau: 2_948, pct: 35 },
  { feature: "Exports", dau: 1_682, pct: 20 },
]

export default function SaasSection() {
  const live = useRealtimeData(saasMetrics, 3500, 0.004)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="MRR" value={live.mrr} change={7.2} format="compact" icon={DollarSign} accentColor="#0d7377" />
        <StatCard label="ARR" value={live.arr} change={7.2} format="compact" icon={Star} accentColor="#0a0a0a" />
        <StatCard label="Total Users" value={live.users} change={15.4} format="number" icon={Users} accentColor="#c9973e" />
        <StatCard label="Monthly Churn" value={live.churn} change={-0.3} format="percent" decimals={1} icon={TrendingDown} accentColor="#c2526b" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 space-y-4">
          <AreaChartCard
            title="MRR Growth"
            subtitle="Monthly recurring revenue trend"
            data={mrrSeries}
            color1="#0d7377"
            prefix="$"
            height={190}
          />
          <AreaChartCard
            title="New vs Churned Users"
            subtitle="Daily user movement"
            data={userGrowthSeries}
            color1="#0d7377"
            color2="#c2526b"
            name1="New"
            name2="Churned"
            showSecondary
            height={160}
          />
        </div>
        <DonutChartCard
          title="Subscription Tiers"
          data={subscriptionTiers}
          centerLabel="Total Users"
          centerValue="8,423"
          height={200}
        />
      </div>

      <div className="card p-5">
        <h3 className="text-[13px] font-semibold tracking-tight mb-4" style={{ color: "#0a0a0a" }}>
          Feature Adoption
        </h3>
        <div className="space-y-3.5">
          {featureUsage.map((f) => (
            <div key={f.feature} className="grid grid-cols-[1fr_auto_120px] items-center gap-4">
              <span className="text-[12px]" style={{ color: "#374151" }}>{f.feature}</span>
              <span className="text-[11px] tabular-nums" style={{ color: "#a8a29e" }}>
                {f.dau.toLocaleString()} DAU
              </span>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "#f0ede8" }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${f.pct}%`, background: "#0d7377" }}
                  />
                </div>
                <span className="text-[11px] tabular-nums w-7 text-right" style={{ color: "#6b7280" }}>
                  {f.pct}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
