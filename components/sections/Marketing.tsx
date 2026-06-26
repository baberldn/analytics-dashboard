"use client"

import { Globe, MousePointer, Percent, Zap, TrendingUp } from "lucide-react"
import StatCard from "@/components/StatCard"
import AreaChartCard from "@/components/charts/AreaChartCard"
import BarChartCard from "@/components/charts/BarChartCard"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import { marketingMetrics, trafficSeries, trafficSources, campaigns, funnelSteps } from "@/lib/data"

const sourceBarData = trafficSources.map((s) => ({
  label: s.source.split(" ")[0],
  value: s.sessions,
}))

export default function Marketing() {
  const live = useRealtimeData(marketingMetrics, 3000, 0.005)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Traffic" value={live.traffic} change={11.3} format="number" icon={Globe} accentColor="#0d7377" />
        <StatCard label="Conversions" value={live.conversions} change={6.8} format="number" icon={MousePointer} accentColor="#0a0a0a" />
        <StatCard label="Click-Through Rate" value={live.ctr} change={0.4} format="percent" decimals={2} icon={Percent} accentColor="#c9973e" />
        <StatCard label="ROAS" value={live.roas} change={0.3} format="number" decimals={1} icon={Zap} accentColor="#c2526b" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <AreaChartCard
            title="Traffic vs Conversions"
            subtitle="Daily sessions and purchases over 30 days"
            data={trafficSeries}
            color1="#0d7377"
            color2="#c9973e"
            name1="Sessions"
            name2="Conversions"
            showSecondary
            height={220}
          />
        </div>

        <div className="card p-5">
          <h3 className="text-[13px] font-semibold tracking-tight mb-4" style={{ color: "#0a0a0a" }}>
            Conversion Funnel
          </h3>
          <div className="space-y-2.5">
            {funnelSteps.map((step, i) => {
              const pct = (step.value / funnelSteps[0].value) * 100
              const dropPct =
                i > 0
                  ? (((funnelSteps[i - 1].value - step.value) / funnelSteps[i - 1].value) * 100).toFixed(0)
                  : null
              return (
                <div key={step.label}>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span style={{ color: "#6b7280" }}>{step.label}</span>
                    <div className="flex items-center gap-2">
                      {dropPct && <span style={{ color: "#c2526b" }}>-{dropPct}%</span>}
                      <span className="font-medium" style={{ color: "#0a0a0a" }}>
                        {step.value.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="h-5 rounded overflow-hidden relative" style={{ background: "#f0ede8" }}>
                    <div
                      className="h-full rounded"
                      style={{
                        width: `${pct}%`,
                        background: "#0d7377",
                        opacity: 0.3 + (pct / 100) * 0.7,
                      }}
                    />
                    <span className="absolute inset-0 flex items-center pl-2 text-[10px] font-medium" style={{ color: "#374151" }}>
                      {pct.toFixed(1)}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <BarChartCard
          title="Traffic Sources"
          subtitle="Session distribution by channel"
          data={sourceBarData}
          height={200}
        />

        <div className="card p-5">
          <h3 className="text-[13px] font-semibold tracking-tight mb-4" style={{ color: "#0a0a0a" }}>
            Active Campaigns
          </h3>
          <div className="space-y-3">
            {campaigns.map((c) => (
              <div
                key={c.name}
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{ background: "#f6f4f0", border: "1px solid #ece9e4" }}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium truncate" style={{ color: "#0a0a0a" }}>
                    {c.name}
                  </p>
                  <p className="text-[10px] mt-0.5" style={{ color: "#a8a29e" }}>
                    ${c.spend.toLocaleString()} spend · {c.conversions.toLocaleString()} conv.
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1 text-[12px] font-semibold" style={{ color: "#0d7377" }}>
                    <TrendingUp size={11} />
                    {c.roas}x ROAS
                  </div>
                  <p className="text-[10px]" style={{ color: "#a8a29e" }}>
                    ${(c.revenue / 1000).toFixed(0)}K rev
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
