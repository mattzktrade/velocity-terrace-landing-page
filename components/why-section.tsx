"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { X, Check } from "lucide-react"

const comparisons = [
  {
    traditional: "Stuffy corporate atmosphere",
    velocity: "High-energy VIP party vibe"
  },
  {
    traditional: "Limited drink options",
    velocity: "Premium open bar all day"
  },
  {
    traditional: "Basic catering",
    velocity: "Gourmet hospitality throughout"
  },
  {
    traditional: "Background music",
    velocity: "World-renowned DJs & live artists"
  },
  {
    traditional: "Standard viewing areas",
    velocity: "Prime Start/Finish line position"
  },
  {
    traditional: "Event ends at race finish",
    velocity: "Exclusive after-party until late"
  },
]

export function WhySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-6 text-xs uppercase tracking-[0.3em] text-primary border border-primary/30 bg-primary/5">
            The Difference
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            <span className="text-foreground">Why </span>
            <span className="text-primary italic">Velocity Terrace?</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
            We&apos;re not here to do boring. Velocity Terrace combines the prestige of premium F1 hospitality 
            with the energy of a world-class event.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Traditional */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 bg-card/50 border border-border"
          >
            <h3 className="text-xl font-semibold text-muted-foreground mb-6 uppercase tracking-wider">
              Traditional Hospitality
            </h3>
            <ul className="space-y-4">
              {comparisons.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                  <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  <span>{item.traditional}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Velocity Terrace */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-8 bg-primary/5 border border-primary/30"
          >
            <h3 className="text-xl font-semibold text-primary mb-6 uppercase tracking-wider">
              Velocity Terrace
            </h3>
            <ul className="space-y-4">
              {comparisons.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{item.velocity}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
