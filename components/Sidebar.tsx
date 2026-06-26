"use client"

import { motion } from "framer-motion"
import {
  LayoutDashboard,
  ShoppingCart,
  Layers,
  TrendingUp,
  Megaphone,
  Settings,
  Bell,
} from "lucide-react"

export type Section = "overview" | "ecommerce" | "saas" | "finance" | "marketing"

const NAV_ITEMS: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "ecommerce", label: "E-Commerce", icon: ShoppingCart },
  { id: "saas", label: "SaaS", icon: Layers },
  { id: "finance", label: "Finance", icon: TrendingUp },
  { id: "marketing", label: "Marketing", icon: Megaphone },
]

interface Props {
  active: Section
  onChange: (s: Section) => void
}

export default function Sidebar({ active, onChange }: Props) {
  return (
    <aside
      className="fixed top-0 left-0 h-full w-[220px] flex flex-col z-30"
      style={{
        background: "#0a0a0a",
        borderRight: "none",
      }}
    >
      <nav className="flex-1 px-3 space-y-0.5 pt-8">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.18em] px-3 mb-3"
          style={{ color: "rgba(255,255,255,0.22)" }}
        >
          Dashboards
        </p>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left relative transition-all duration-150"
              style={{ color: isActive ? "#ffffff" : "rgba(255,255,255,0.35)" }}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-bg"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <Icon size={15} className="relative z-10 shrink-0" />
              <span className="relative z-10 text-[13px] font-medium tracking-tight">{label}</span>
              {isActive && (
                <div
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-full"
                  style={{ background: "#c9973e" }}
                />
              )}
            </button>
          )
        })}
      </nav>

      <div className="px-3 pb-6 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <button
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-[13px]"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          <Bell size={15} />
          Alerts
        </button>
        <button
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-[13px]"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          <Settings size={15} />
          Settings
        </button>
        <div className="flex items-center gap-3 px-3 py-3 mt-1">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold"
            style={{ background: "#c9973e", color: "#fff" }}
          >
            BB
          </div>
          <div>
            <p className="text-[12px] font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>
              Beril B.
            </p>
            <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>
              Admin
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
