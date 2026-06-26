"use client"

import { TrendingUp, TrendingDown } from "lucide-react"
import AnimatedNumber, { type Format } from "./AnimatedNumber"
import type { LucideIcon } from "lucide-react"

interface Props {
  label: string
  value: number
  change?: number
  format?: Format
  decimals?: number
  icon: LucideIcon
  accentColor?: string
  glowClass?: string
}

export default function StatCard({
  label,
  value,
  change,
  format = "number",
  decimals = 0,
  icon: Icon,
  accentColor = "#0a0a0a",
  glowClass = "",
}: Props) {
  const isUp = change !== undefined ? change >= 0 : true

  return (
    <div className={`card p-5 flex flex-col gap-4 ${glowClass}`}>
      <div className="flex items-start justify-between">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{
            background: accentColor + "10",
            border: `1px solid ${accentColor}20`,
          }}
        >
          <Icon size={16} style={{ color: accentColor }} />
        </div>

        {change !== undefined && (
          <div
            className={`flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-full ${
              isUp
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            {isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {Math.abs(change).toFixed(1)}%
          </div>
        )}
      </div>

      <div>
        <p className="text-[12px] mb-1" style={{ color: "#a8a29e" }}>{label}</p>
        <AnimatedNumber
          value={value}
          format={format}
          decimals={decimals}
          className="text-[22px] font-semibold tracking-tight tabular-nums"
          style={{ color: "#0a0a0a" }}
        />
      </div>
    </div>
  )
}
