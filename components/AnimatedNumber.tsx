"use client"

import { useEffect, useRef, useState } from "react"

export type Format = "currency" | "number" | "percent" | "compact"

function formatValue(v: number, format: Format, decimals: number): string {
  switch (format) {
    case "currency":
      return "$" + v.toLocaleString("en-US", { maximumFractionDigits: 0 })
    case "percent":
      return v.toFixed(decimals) + "%"
    case "compact":
      if (v >= 1_000_000) return "$" + (v / 1_000_000).toFixed(1) + "M"
      if (v >= 1_000) return "$" + (v / 1_000).toFixed(0) + "K"
      return "$" + v.toFixed(0)
    default:
      return v.toLocaleString("en-US", { maximumFractionDigits: decimals })
  }
}

interface Props {
  value: number
  format?: Format
  decimals?: number
  duration?: number
  className?: string
  style?: React.CSSProperties
}

export default function AnimatedNumber({
  value,
  format = "number",
  decimals = 0,
  duration = 600,
  className,
  style,
}: Props) {
  const [display, setDisplay] = useState(value)
  const from = useRef(value)
  const startTime = useRef<number | null>(null)
  const rafId = useRef<number | null>(null)

  useEffect(() => {
    from.current = display
    startTime.current = null

    const animate = (ts: number) => {
      if (startTime.current === null) startTime.current = ts
      const elapsed = ts - startTime.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(from.current + (value - from.current) * eased)
      if (progress < 1) rafId.current = requestAnimationFrame(animate)
    }

    rafId.current = requestAnimationFrame(animate)
    return () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration])

  return (
    <span className={className} style={style}>{formatValue(display, format, decimals)}</span>
  )
}
