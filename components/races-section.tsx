"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useCallback, useEffect } from "react"
import { Play } from "lucide-react"
import type { CarouselApi } from "@/components/ui/carousel"
import { Calendar, MapPin, Clock, ArrowRight, Check } from "lucide-react"
import { monacoPackage } from "@/lib/monaco-content"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const races = [
  {
    id: "monaco",
    name: "Monaco Grand Prix",
    venue: monacoPackage.venue,
    location: monacoPackage.location,
    dates: monacoPackage.dates,
    hours: monacoPackage.hours,
    description: monacoPackage.tagline,
    intro: monacoPackage.intro,
    inclusions: monacoPackage.inclusions,
    image: monacoPackage.heroImage,
    video: monacoPackage.video,
    gradient: "from-blue-500/20 via-transparent to-transparent",
  },
  {
    id: "singapore",
    name: "Singapore Grand Prix",
    location: "Marina Bay, Singapore",
    dates: "October 3-4, 2026",
    description:
      "The most spectacular night race on the calendar. Experience the electrifying atmosphere under the lights of Marina Bay.",
    highlights: [
      "Stunning Night Race",
      "Marina Bay Skyline",
      "Asian Hospitality Excellence",
    ],
    image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=1200&q=80",
    gradient: "from-purple-500/20 via-transparent to-transparent",
  },
  {
    id: "abudhabi",
    name: "Abu Dhabi Grand Prix",
    location: "Yas Marina Circuit",
    dates: "December 5-6, 2026",
    description:
      "The season finale at the stunning Yas Marina Circuit. Watch the championship drama unfold as the sun sets over the desert.",
    highlights: [
      "Season Finale Drama",
      "Sunset Views",
      "World-Class Entertainment",
    ],
    image: "https://images.unsplash.com/photo-1541447271487-09612b3f49f7?w=1200&q=80",
    gradient: "from-orange-500/20 via-transparent to-transparent",
  },
]

type Race = (typeof races)[number]

function MonacoMediaPanel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const videoRef = useRef<HTMLVideoElement>(null)
  const slides = monacoPackage.mediaSlides
  const videoSlideIndex = slides.findIndex((s) => s.type === "video")

  const onCarouselSelect = useCallback((api: CarouselApi) => {
    const index = api.selectedScrollSnap()
    setActiveIndex(index)
    if (index !== videoSlideIndex && videoRef.current) {
      videoRef.current.pause()
    }
  }, [videoSlideIndex])

  const goToSlide = (index: number) => {
    carouselApi?.scrollTo(index)
    setActiveIndex(index)
    if (index !== videoSlideIndex && videoRef.current) {
      videoRef.current.pause()
    }
  }

  useEffect(() => {
    return () => videoRef.current?.pause()
  }, [])

  return (
    <div className="lg:sticky lg:top-28">
      <Carousel
        opts={{ align: "start", loop: true }}
        className="w-full relative"
        setApi={(api) => {
          setCarouselApi(api)
          if (!api) return
          onCarouselSelect(api)
          api.on("select", () => onCarouselSelect(api))
        }}
      >
        <CarouselContent className="-ml-2">
          {slides.map((slide, index) => (
            <CarouselItem key={`${slide.type}-${slide.src}`} className="pl-2 basis-full">
              <div className="relative aspect-[4/3] overflow-hidden border border-border bg-card">
                {slide.type === "video" ? (
                  <video
                    ref={videoRef}
                    src={slide.src}
                    poster={slide.poster}
                    controls
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none" />
                <p className="absolute bottom-3 left-4 text-sm font-medium text-foreground">
                  {slide.title}
                </p>
                {index === 0 && (
                  <div className="absolute top-4 left-4 pointer-events-none">
                    <span className="px-3 py-1.5 bg-primary text-primary-foreground text-xs uppercase tracking-widest font-medium">
                      2026
                    </span>
                  </div>
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3 top-1/2 -translate-y-1/2 border-primary/30 bg-background/80 hover:bg-background" />
        <CarouselNext className="right-3 top-1/2 -translate-y-1/2 border-primary/30 bg-background/80 hover:bg-background" />
      </Carousel>

      <div className="flex items-center justify-between mt-3 px-1">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">
          Media
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {activeIndex + 1} / {slides.length}
        </span>
      </div>

      <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
        {slides.map((slide, index) => (
          <button
            key={`thumb-${slide.src}`}
            type="button"
            onClick={() => goToSlide(index)}
            className={`relative shrink-0 w-14 h-10 sm:w-16 sm:h-12 overflow-hidden border-2 transition-all ${
              activeIndex === index
                ? "border-primary opacity-100"
                : "border-transparent opacity-50 hover:opacity-80"
            }`}
            aria-label={`View ${slide.title}`}
            aria-current={activeIndex === index}
          >
            <img
              src={slide.type === "video" ? slide.poster : slide.src}
              alt=""
              className="w-full h-full object-cover"
            />
            {slide.type === "video" && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/40">
                <Play className="w-4 h-4 text-white" fill="white" />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

function MonacoRaceContent({ race }: { race: Race }) {
  if (race.id !== "monaco" || !("inclusions" in race) || !race.inclusions) return null

  return (
    <>
      <p className="text-sm uppercase tracking-widest text-primary">{race.venue}</p>
      <p className="text-lg text-muted-foreground leading-relaxed">{race.intro}</p>

      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-foreground font-medium mb-4">
          Your Hospitality Includes
        </p>
        <ul className="space-y-3">
          {race.inclusions.map((item) => (
            <li key={item} className="flex items-start gap-3 text-foreground/90">
              <Check className="w-4 h-4 text-primary shrink-0 mt-1" />
              <span className="text-sm leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export function RacesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeRace, setActiveRace] = useState("monaco")

  return (
    <section id="races" className="py-24 md:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-6 text-xs uppercase tracking-[0.3em] text-primary border border-primary/30 bg-primary/5">
            2026 Calendar
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            <span className="text-foreground">Three Legendary </span>
            <span className="text-primary italic">Circuits</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
            Experience Velocity Terrace at the most prestigious races on the F1 calendar.
            Each location offers a unique atmosphere with the same unparalleled hospitality.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {races.map((race) => (
            <button
              key={race.id}
              onClick={() => setActiveRace(race.id)}
              className={`px-6 py-3 text-sm uppercase tracking-widest font-medium transition-all duration-300 ${
                activeRace === race.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
              }`}
            >
              {race.name.split(" ")[0]}
            </button>
          ))}
        </div>

        {races.map((race) => (
          <motion.div
            key={race.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: activeRace === race.id ? 1 : 0 }}
            className={`${activeRace === race.id ? "block" : "hidden"}`}
          >
            <div
              className={`grid gap-8 items-start ${
                race.id === "monaco" ? "lg:grid-cols-2" : "lg:grid-cols-2 lg:items-center"
              }`}
            >
              {race.id === "monaco" ? (
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <MonacoMediaPanel />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative aspect-[4/3] overflow-hidden"
                >
                  <img src={race.image} alt={race.name} className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-r ${race.gradient}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <span className="px-4 py-2 bg-primary text-primary-foreground text-xs uppercase tracking-widest font-medium">
                      2026
                    </span>
                  </div>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="space-y-6"
              >
                <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  {race.name}
                </h3>

                <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <span>{race.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary shrink-0" />
                    <span>{race.dates}</span>
                  </div>
                  {"hours" in race && race.hours && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary shrink-0" />
                      <span>{race.hours}</span>
                    </div>
                  )}
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed">{race.description}</p>

                {race.id === "monaco" ? (
                  <MonacoRaceContent race={race} />
                ) : (
                  "highlights" in race &&
                  race.highlights && (
                    <ul className="space-y-3">
                      {race.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-3 text-foreground">
                          <span className="w-2 h-2 bg-primary rounded-full shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )
                )}

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm uppercase tracking-widest font-medium hover:bg-primary/90 transition-all duration-300 group"
                >
                  Enquire for {race.name.split(" ")[0]}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
