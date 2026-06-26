"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import Sidebar, { type Section } from "@/components/Sidebar"
import TopBar from "@/components/TopBar"
import Overview from "@/components/sections/Overview"
import Ecommerce from "@/components/sections/Ecommerce"
import SaasSection from "@/components/sections/SaasSection"
import Finance from "@/components/sections/Finance"
import Marketing from "@/components/sections/Marketing"

const SECTIONS: Record<Section, React.ReactNode> = {
  overview: <Overview />,
  ecommerce: <Ecommerce />,
  saas: <SaasSection />,
  finance: <Finance />,
  marketing: <Marketing />,
}

export default function Home() {
  const [section, setSection] = useState<Section>("overview")

  return (
    <div className="flex min-h-screen">
      <Sidebar active={section} onChange={setSection} />

      {/* Main content */}
      <div
        className="flex-1 flex flex-col"
        style={{ marginLeft: 220 }}
      >
        <TopBar section={section} />

        <main className="flex-1 p-6 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {SECTIONS[section]}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
