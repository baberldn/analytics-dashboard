"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"

interface TooltipProps {
  active?: boolean
  payload?: Array<{ value: number; name: string }>
  label?: string
  prefix?: string
}

function CustomTooltip({ active, payload, label, prefix = "" }: TooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e8e4de",
        borderRadius: 10,
        padding: "8px 12px",
        fontSize: 12,
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
      }}
    >
      <p style={{ color: "#a8a29e", marginBottom: 4 }}>{label}</p>
      <p style={{ color: "#0a0a0a", fontWeight: 600 }}>
        {prefix}{payload[0].value.toLocaleString()}
      </p>
    </div>
  )
}

interface BarItem {
  label: string
  value: number
  color?: string
}

interface Props {
  title: string
  subtitle?: string
  data: BarItem[]
  prefix?: string
  height?: number
  layout?: "vertical" | "horizontal"
}

const COLORS = ["#0d7377", "#c9973e", "#c2526b", "#6366f1", "#a78bfa"]

export default function BarChartCard({
  title,
  subtitle,
  data,
  prefix = "",
  height = 200,
  layout = "horizontal",
}: Props) {
  return (
    <div className="card p-5">
      <div className="mb-4">
        <h3 className="text-[13px] font-semibold tracking-tight" style={{ color: "#0a0a0a" }}>
          {title}
        </h3>
        {subtitle && <p className="text-[11px] mt-0.5" style={{ color: "#a8a29e" }}>{subtitle}</p>}
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart
          data={data.map((d) => ({ ...d, name: d.label }))}
          layout={layout}
          margin={
            layout === "vertical"
              ? { top: 4, right: 20, left: 60, bottom: 0 }
              : { top: 4, right: 4, left: -20, bottom: 0 }
          }
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
          {layout === "vertical" ? (
            <>
              <XAxis
                type="number"
                tick={{ fill: "#a8a29e", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) =>
                  prefix + (v >= 1000 ? (v / 1000).toFixed(0) + "k" : v)
                }
              />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fill: "#6b7280", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                width={60}
              />
            </>
          ) : (
            <>
              <XAxis
                dataKey="name"
                tick={{ fill: "#a8a29e", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fill: "#a8a29e", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) =>
                  prefix + (v >= 1000 ? (v / 1000).toFixed(0) + "k" : v)
                }
              />
            </>
          )}
          <Tooltip
            content={<CustomTooltip prefix={prefix} />}
            cursor={{ fill: "rgba(0,0,0,0.03)" }}
          />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={36}>
            {data.map((_, i) => (
              <Cell key={i} fill={data[i].color ?? COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
