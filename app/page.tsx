import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { MarqueeBanner } from "@/components/marquee-banner"
import { ExperienceSection } from "@/components/experience-section"
import { WhySection } from "@/components/why-section"
import { StatsSection } from "@/components/stats-section"
import { RacesSection } from "@/components/races-section"
import { GallerySection } from "@/components/gallery-section"
import { TestimonialsSection } from "@/components/testimonials-section"

import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <MarqueeBanner />
      <ExperienceSection />
      <WhySection />
      <StatsSection />
      <RacesSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
