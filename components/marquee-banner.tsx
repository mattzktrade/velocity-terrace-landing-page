"use client"

import { motion } from "framer-motion"

const items = [
  "MONACO GP 6-7 JUNE 2026",
  "★",
  "START/FINISH VIEWS",
  "★",
  "11 HOURS VIP DAILY",
  "★",
  "OPEN BAR",
  "★",
  "AFTER-PARTY 8-10PM",
  "★",
  "INTERNATIONAL DJS",
  "★",
  "MONACO HARBOUR",
  "★",
  "SINGAPORE GP",
  "★",
  "ABU DHABI GP",
  "★",
]

export function MarqueeBanner() {
  return (
    <div className="py-4 bg-primary overflow-hidden">
      <div className="flex">
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 gap-8"
        >
          {[...items, ...items, ...items].map((item, index) => (
            <span
              key={index}
              className="text-primary-foreground text-sm uppercase tracking-[0.2em] font-medium whitespace-nowrap"
            >
              {item}
            </span>
          ))}
        </motion.div>
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 gap-8"
        >
          {[...items, ...items, ...items].map((item, index) => (
            <span
              key={index}
              className="text-primary-foreground text-sm uppercase tracking-[0.2em] font-medium whitespace-nowrap"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
