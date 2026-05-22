"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Play, Pause } from "lucide-react"
import { monacoPackage } from "@/lib/monaco-content"

const highlights = [
  { label: "Open Bar All Day", detail: "Champagne, premium wines, spirits & beers" },
  { label: "Live Entertainment", detail: "High-end music from morning to close" },
  { label: "After-Party", detail: "International DJs, 8pm – 10pm both days" },
  { label: "Big Screens", detail: "Never miss a moment on or off the track" },
]

function VideoFeature() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <div className="relative aspect-[9/16] md:aspect-video rounded-2xl overflow-hidden group cursor-pointer" onClick={togglePlay}>
      <video
        ref={videoRef}
        src={monacoPackage.video.src}
        poster={monacoPackage.video.poster}
        className="w-full h-full object-cover"
        loop
        muted
        playsInline
      />
      <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
        <div className="w-20 h-20 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
          {isPlaying ? <Pause className="w-8 h-8 text-primary-foreground" /> : <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
        <p className="text-sm uppercase tracking-wider text-primary mb-1">{monacoPackage.video.label}</p>
        <p className="text-xl font-semibold text-white">Experience the Energy</p>
      </div>
    </div>
  )
}

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 md:py-32 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 mb-6 text-xs uppercase tracking-[0.3em] text-primary border border-primary/30 bg-primary/5">
            The Experience
          </span>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-foreground">F1 Hospitality </span>
            <span className="text-primary italic">Reimagined</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
            Forget traditional corporate hospitality. Velocity Terrace at Monaco is motorsport, luxury, and style — 
            with a party that runs from 11am to 10pm.
          </p>
        </motion.div>

        <div className="space-y-32">
          {monacoPackage.experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-8 -right-4 lg:-right-8 text-[120px] lg:text-[180px] font-serif font-bold text-primary/10 leading-none select-none pointer-events-none">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>

              <div className={`relative z-10 ${index % 2 === 1 ? 'lg:order-1 lg:text-right' : ''}`}>
                <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">{exp.subtitle}</p>
                <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                  {exp.title}
                </h3>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  {exp.description}
                </p>
                <div className={`mt-8 h-px w-24 bg-gradient-to-r from-primary to-transparent ${index % 2 === 1 ? 'lg:ml-auto lg:bg-gradient-to-l' : ''}`} />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            <div className="lg:col-span-3">
              <VideoFeature />
            </div>
            <div className="lg:col-span-2 lg:pl-8">
              <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">More Than Hospitality</p>
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Party You&apos;ll Never Forget
              </h3>
              <div className="space-y-6">
                {highlights.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <span className="text-primary font-bold">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
