"use client"

import { Wallet, TrendingUp, Activity, BarChart2 } from "lucide-react"
import StatCard from "@/components/StatCard"
import AreaChartCard from "@/components/charts/AreaChartCard"
import DonutChartCard from "@/components/charts/DonutChartCard"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import { financeMetrics, portfolioSeries, assetAllocation, recentTransactions } from "@/lib/data"

export default function Finance() {
  const live = useRealtimeData(financeMetrics, 2000, 0.008)
  const pnlPositive = live.pnl >= 0

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Portfolio Value" value={live.portfolio} change={live.pnlPct} format="compact" icon={Wallet} accentColor="#0a0a0a" />
        <StatCard
          label="Today's P&L"
          value={Math.abs(live.pnl)}
          change={live.pnlPct}
          format="currency"
          icon={TrendingUp}
          accentColor={pnlPositive ? "#0d7377" : "#c2526b"}
        />
        <StatCard label="Sharpe Ratio" value={live.sharpe} format="number" decimals={2} icon={Activity} accentColor="#c9973e" />
        <StatCard label="Risk Score" value={42} format="number" icon={BarChart2} accentColor="#a78bfa" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <AreaChartCard
            title="Portfolio vs Benchmark"
            subtitle="30-day performance comparison"
            data={portfolioSeries}
            color1="#0d7377"
            color2="#c9973e"
            name1="Portfolio"
            name2="S&P 500"
            prefix="$"
            showSecondary
            height={240}
          />
        </div>
        <DonutChartCard
          title="Asset Allocation"
          data={assetAllocation}
          centerLabel="Diversified"
          centerValue="5 Assets"
          height={200}
        />
      </div>

      <div className="card p-5">
        <h3 className="text-[13px] font-semibold tracking-tight mb-4" style={{ color: "#0a0a0a" }}>
          Recent Transactions
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr style={{ borderBottom: "1px solid #f0ede8" }}>
                {["Asset", "Type", "Quantity", "Price", "Total", "Date"].map((h) => (
                  <th key={h} className="text-left pb-3 pr-6 font-medium" style={{ color: "#a8a29e" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #f6f4f0" }}>
                  <td className="py-3 pr-6 font-semibold" style={{ color: "#0a0a0a" }}>{tx.asset}</td>
                  <td className="py-3 pr-6">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        tx.type === "BUY"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {tx.type}
                    </span>
                  </td>
                  <td className="py-3 pr-6 tabular-nums" style={{ color: "#6b7280" }}>{tx.qty}</td>
                  <td className="py-3 pr-6 tabular-nums" style={{ color: "#6b7280" }}>
                    ${tx.price.toLocaleString()}
                  </td>
                  <td className="py-3 pr-6 font-medium tabular-nums" style={{ color: "#0a0a0a" }}>
                    ${tx.total.toLocaleString()}
                  </td>
                  <td className="py-3" style={{ color: "#a8a29e" }}>{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
