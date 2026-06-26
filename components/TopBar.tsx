"use client"

import { useEffect, useState } from "react"
import { Search, Bell } from "lucide-react"
import type { Section } from "./Sidebar"

const TITLES: Record<Section, { title: string; subtitle: string }> = {
  overview: { title: "Command Center", subtitle: "All platforms at a glance" },
  ecommerce: { title: "E-Commerce", subtitle: "Sales, orders & product insights" },
  saas: { title: "SaaS Metrics", subtitle: "Subscriptions, MRR & user growth" },
  finance: { title: "Finance", subtitle: "Portfolio performance & transactions" },
  marketing: { title: "Marketing", subtitle: "Traffic, campaigns & conversions" },
}

interface Props {
  section: Section
}

export default function TopBar({ section }: Props) {
  const [time, setTime] = useState("")

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      )
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const { title, subtitle } = TITLES[section]

  return (
    <header
      className="h-16 flex items-center justify-between px-6"
      style={{ borderBottom: "1px solid #e8e4de", background: "#f6f4f0" }}
    >
      <div>
        <h1 className="text-[15px] font-semibold tracking-tight" style={{ color: "#0a0a0a" }}>
          {title}
        </h1>
        <p className="text-[12px]" style={{ color: "#a8a29e" }}>
          {subtitle}
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Live indicator */}
        <div className="flex items-center gap-2 text-[12px]" style={{ color: "#a8a29e" }}>
          <div className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: "#0d7377" }} />
          <span className="tabular-nums">{time}</span>
        </div>

        {/* Search */}
        <div
          className="flex items-center gap-2 px-3 h-8 rounded-lg text-[12px]"
          style={{
            background: "#ffffff",
            border: "1px solid #e8e4de",
            color: "#a8a29e",
          }}
        >
          <Search size={12} />
          <span>Search...</span>
          <kbd
            className="text-[10px] px-1 rounded"
            style={{ background: "#f0ede8", color: "#a8a29e" }}
          >
            ⌘K
          </kbd>
        </div>

        {/* Notifications */}
        <button
          className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
          style={{
            background: "#ffffff",
            border: "1px solid #e8e4de",
            color: "#6b7280",
          }}
        >
          <Bell size={13} />
          <span
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
            style={{ background: "#c9973e" }}
          />
        </button>

        {/* Date chip */}
        <div
          className="text-[12px] px-3 h-8 rounded-lg flex items-center"
          style={{
            background: "#ffffff",
            border: "1px solid #e8e4de",
            color: "#6b7280",
          }}
        >
          {new Date().toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })}
        </div>
      </div>
    </header>
  )
}
