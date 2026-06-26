"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import type { DataPoint } from "@/lib/data"

interface TooltipProps {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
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
        padding: "10px 14px",
        fontSize: 12,
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
      }}
    >
      <p style={{ color: "#a8a29e", marginBottom: 6 }}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color, fontWeight: 600 }}>
          {p.name}: {prefix}
          {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  )
}

interface Props {
  title: string
  subtitle?: string
  data: DataPoint[]
  color1?: string
  color2?: string
  name1?: string
  name2?: string
  prefix?: string
  showSecondary?: boolean
  height?: number
}

export default function AreaChartCard({
  title,
  subtitle,
  data,
  color1 = "#0d7377",
  color2 = "#c9973e",
  name1 = "Value",
  name2 = "Secondary",
  prefix = "",
  showSecondary = false,
  height = 200,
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
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={`grad-${name1}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color1} stopOpacity={0.12} />
              <stop offset="95%" stopColor={color1} stopOpacity={0} />
            </linearGradient>
            {showSecondary && (
              <linearGradient id={`grad-${name2}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color2} stopOpacity={0.1} />
                <stop offset="95%" stopColor={color2} stopOpacity={0} />
              </linearGradient>
            )}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
          <XAxis
            dataKey="date"
            tick={{ fill: "#a8a29e", fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: "#a8a29e", fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) =>
              prefix
                ? prefix + (v >= 1000 ? (v / 1000).toFixed(0) + "k" : v)
                : v >= 1000
                ? (v / 1000).toFixed(0) + "k"
                : v
            }
          />
          <Tooltip content={<CustomTooltip prefix={prefix} />} />
          {showSecondary && (
            <Legend
              wrapperStyle={{ fontSize: 11, color: "#a8a29e" }}
            />
          )}
          <Area
            type="monotone"
            dataKey="value"
            name={name1}
            stroke={color1}
            strokeWidth={1.5}
            fill={`url(#grad-${name1})`}
            dot={false}
            activeDot={{ r: 3, fill: color1, strokeWidth: 0 }}
          />
          {showSecondary && (
            <Area
              type="monotone"
              dataKey="secondary"
              name={name2}
              stroke={color2}
              strokeWidth={1.5}
              fill={`url(#grad-${name2})`}
              dot={false}
              activeDot={{ r: 3, fill: color2, strokeWidth: 0 }}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
