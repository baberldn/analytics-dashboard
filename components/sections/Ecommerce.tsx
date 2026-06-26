"use client"

import { DollarSign, Package, ShoppingCart, RotateCcw, TrendingUp, TrendingDown } from "lucide-react"
import StatCard from "@/components/StatCard"
import AreaChartCard from "@/components/charts/AreaChartCard"
import DonutChartCard from "@/components/charts/DonutChartCard"
import BarChartCard from "@/components/charts/BarChartCard"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import { ecommerceMetrics, revenueSeries, topProducts, orderStatus } from "@/lib/data"

const geoData = [
  { label: "United States", value: 312_840, color: "#0a0a0a" },
  { label: "United Kingdom", value: 148_200, color: "#0d7377" },
  { label: "Germany", value: 98_600, color: "#c9973e" },
  { label: "Canada", value: 74_800, color: "#c2526b" },
  { label: "Australia", value: 56_300, color: "#a78bfa" },
]

export default function Ecommerce() {
  const live = useRealtimeData(ecommerceMetrics, 3000, 0.005)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Monthly Revenue" value={live.revenue} change={14.2} format="compact" icon={DollarSign} accentColor="#0d7377" />
        <StatCard label="Total Orders" value={live.orders} change={9.7} format="number" icon={Package} accentColor="#0a0a0a" />
        <StatCard label="Avg. Order Value" value={live.aov} change={3.1} format="currency" decimals={2} icon={ShoppingCart} accentColor="#c9973e" />
        <StatCard label="Return Rate" value={live.returnRate} change={-0.4} format="percent" decimals={1} icon={RotateCcw} accentColor="#c2526b" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <AreaChartCard
            title="Daily Revenue"
            subtitle="Last 30 days"
            data={revenueSeries}
            color1="#0d7377"
            prefix="$"
            height={220}
          />
        </div>
        <DonutChartCard
          title="Order Status"
          data={orderStatus}
          centerLabel="Total"
          centerValue="12,847"
          height={180}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="text-[13px] font-semibold tracking-tight mb-4" style={{ color: "#0a0a0a" }}>
            Top Products
          </h3>
          <div className="space-y-3.5">
            {topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="text-[11px] w-4 tabular-nums" style={{ color: "#a8a29e" }}>
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] truncate" style={{ color: "#374151" }}>{p.name}</p>
                  <div
                    className="h-1 rounded-full mt-1.5 overflow-hidden"
                    style={{ background: "#f0ede8" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(p.sales / topProducts[0].sales) * 100}%`,
                        background: "#0d7377",
                      }}
                    />
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[12px] font-semibold" style={{ color: "#0a0a0a" }}>
                    ${(p.revenue / 1000).toFixed(0)}K
                  </p>
                  <p className={`text-[10px] flex items-center justify-end gap-0.5 ${p.change >= 0 ? "text-emerald-700" : "text-red-600"}`}>
                    {p.change >= 0 ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
                    {Math.abs(p.change)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <BarChartCard
          title="Revenue by Region"
          subtitle="Top 5 markets this month"
          data={geoData}
          prefix="$"
          layout="vertical"
          height={220}
        />
      </div>
    </div>
  )
}
