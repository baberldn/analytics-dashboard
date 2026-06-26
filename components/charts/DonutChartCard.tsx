"use client"

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts"

interface Slice {
  name: string
  value: number
  fill: string
}

interface Props {
  title: string
  subtitle?: string
  data: Slice[]
  centerLabel?: string
  centerValue?: string
  height?: number
}

interface TooltipProps {
  active?: boolean
  payload?: Array<{ name: string; value: number; payload: Slice }>
}

function CustomTooltip({ active, payload }: TooltipProps) {
  if (!active || !payload?.length) return null
  const item = payload[0]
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
      <p style={{ color: item.payload.fill, fontWeight: 600 }}>{item.name}</p>
      <p style={{ color: "#6b7280" }}>{item.value.toLocaleString()}</p>
    </div>
  )
}

export default function DonutChartCard({
  title,
  subtitle,
  data,
  centerLabel,
  centerValue,
  height = 220,
}: Props) {
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div className="card p-5">
      <div className="mb-2">
        <h3 className="text-[13px] font-semibold tracking-tight" style={{ color: "#0a0a0a" }}>
          {title}
        </h3>
        {subtitle && <p className="text-[11px] mt-0.5" style={{ color: "#a8a29e" }}>{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative" style={{ width: height * 0.85, height }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius="55%"
                outerRadius="80%"
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((d, i) => (
                  <Cell key={i} fill={d.fill} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {centerValue && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[15px] font-semibold" style={{ color: "#0a0a0a" }}>
                {centerValue}
              </span>
              {centerLabel && (
                <span className="text-[10px] mt-0.5" style={{ color: "#a8a29e" }}>
                  {centerLabel}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2.5 flex-1 min-w-0">
          {data.map((d) => (
            <div key={d.name} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full shrink-0" style={{ background: d.fill }} />
              <span className="text-[11px] truncate flex-1" style={{ color: "#6b7280" }}>
                {d.name}
              </span>
              <span className="text-[11px] font-medium tabular-nums" style={{ color: "#0a0a0a" }}>
                {((d.value / total) * 100).toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
