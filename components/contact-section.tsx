"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react"
import { contact } from "@/lib/contact"

const channels = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    description: "Quickest way to reach us — packages, availability & questions.",
    value: contact.whatsappNumber,
    href: contact.whatsappMessage,
    external: true,
    icon: MessageCircle,
    accent: "hover:border-[#25D366]/50 hover:bg-[#25D366]/5",
    iconClass: "bg-[#25D366] text-white",
    valueClass: "text-[#25D366]",
  },
  {
    id: "email",
    label: "Email",
    description: "Detailed enquiries, group bookings & anything you’d like in writing.",
    value: contact.email,
    href: contact.emailHref,
    external: false,
    icon: Mail,
    accent: "hover:border-primary/50 hover:bg-primary/5",
    iconClass: "bg-primary text-primary-foreground",
    valueClass: "text-primary",
  },
] as const

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32 border-t border-border bg-card/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-16"
        >
          <span className="inline-block px-4 py-2 mb-6 text-xs uppercase tracking-[0.3em] text-primary border border-primary/30 bg-primary/5">
            Contact Us
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            <span className="text-foreground">Get in </span>
            <span className="text-primary italic">Touch</span>
          </h2>
          <p className="max-w-xl mx-auto text-lg text-muted-foreground leading-relaxed">
            Questions about Monaco, Singapore or Abu Dhabi? Email or WhatsApp our team — we&apos;re happy to help.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {channels.map((channel, index) => (
            <motion.a
              key={channel.id}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
              className={`group block p-8 md:p-10 bg-card/50 border border-border transition-all duration-300 ${channel.accent}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-5 min-w-0">
                  <div
                    className={`w-14 h-14 shrink-0 flex items-center justify-center ${channel.iconClass}`}
                  >
                    <channel.icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2">
                      {channel.label}
                    </p>
                    <p
                      className={`font-medium text-lg md:text-xl break-all ${channel.valueClass} group-hover:underline underline-offset-4 decoration-primary/40`}
                    >
                      {channel.value}
                    </p>
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                      {channel.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </motion.a>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-sm text-muted-foreground mt-10 tracking-wide"
        >
          We typically respond within 24 hours
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex items-center justify-center gap-4 mt-8"
        >
          <div className="h-px w-12 bg-primary/40" />
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Monaco · Singapore · Abu Dhabi
          </span>
          <div className="h-px w-12 bg-primary/40" />
        </motion.div>
      </div>
    </section>
  )
}
