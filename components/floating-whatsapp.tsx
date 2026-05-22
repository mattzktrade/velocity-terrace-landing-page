"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X } from "lucide-react"
import { contact } from "@/lib/contact"

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 right-6 z-50"
        >
          {/* Expanded Message */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="absolute bottom-20 right-0 w-72 p-4 bg-card border border-border shadow-2xl mb-2"
              >
                <button
                  onClick={() => setIsExpanded(false)}
                  className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
                >
                  <X size={16} />
                </button>
                <p className="text-foreground font-medium mb-2">Need help?</p>
                <p className="text-muted-foreground text-sm mb-4">
                  Chat with our team on WhatsApp for quick responses about Velocity Terrace packages.
                </p>
                <a
                  href={contact.whatsappMessage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 bg-[#25D366] text-white text-center text-sm font-medium hover:bg-[#20BD5A] transition-colors"
                >
                  Start Chat
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* WhatsApp Button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="group flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
            aria-label="Contact via WhatsApp"
          >
            <MessageCircle className="w-6 h-6 text-white" fill="white" />
          </button>

          {/* Pulse Animation */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
