"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Absolutely incredible experience. The views, the atmosphere, the service - everything was beyond expectations. This is how F1 should be experienced.",
    author: "James M.",
    role: "Monaco GP 2025"
  },
  {
    quote: "Forget boring corporate hospitality. Velocity Terrace is a party with the best views in Formula 1. We're already booked for next year.",
    author: "Sarah K.",
    role: "Singapore GP 2025"
  },
  {
    quote: "The combination of world-class entertainment and incredible track views is unmatched. The team made us feel like VIPs from start to finish.",
    author: "Michael R.",
    role: "Abu Dhabi GP 2025"
  }
]

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-6 text-xs uppercase tracking-[0.3em] text-primary border border-primary/30 bg-primary/5">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            <span className="text-foreground">What Our Guests </span>
            <span className="text-primary italic">Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="p-8 bg-card border border-border hover:border-primary/50 transition-colors duration-300"
            >
              <Quote className="w-10 h-10 text-primary/30 mb-4" />
              <p className="text-foreground text-lg leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div>
                <span className="block text-foreground font-medium">{testimonial.author}</span>
                <span className="text-muted-foreground text-sm">{testimonial.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
