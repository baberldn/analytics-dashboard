"use client"

import { useState, useEffect, useRef } from "react"

type NumericRecord = Record<string, number>

export function useRealtimeData<T extends NumericRecord>(
  initial: T,
  intervalMs = 3000,
  variancePct = 0.008,
): T {
  const [data, setData] = useState<T>(initial)
  const ref = useRef(initial)

  useEffect(() => {
    const id = setInterval(() => {
      setData((prev) => {
        const next = { ...prev } as T
        for (const key in prev) {
          const v = prev[key]
          if (typeof v === "number") {
            const delta = v * variancePct * (Math.random() - 0.5) * 2
            ;(next as NumericRecord)[key] = v + delta
          }
        }
        ref.current = next
        return next
      })
    }, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs, variancePct])

  return data
}

export function useTickingValue(base: number, variance = 0.01) {
  const [value, setValue] = useState(base)
  useEffect(() => {
    const id = setInterval(() => {
      setValue((v) => {
        const delta = v * variance * (Math.random() - 0.5) * 2
        return v + delta
      })
    }, 2000 + Math.random() * 2000)
    return () => clearInterval(id)
  }, [variance])
  return value
}
