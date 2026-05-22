export const monacoPackage = {
  name: "Monaco Grand Prix 2026",
  venue: "Velocity Terrace, Circuit de Monaco",
  location: "Start/Finish Straight, Monte Carlo",
  dates: "Saturday 6 – Sunday 7 June 2026",
  hours: "11:00am – 10:00pm daily",
  tagline:
    "The crown jewel of Formula 1 — front-row views over the starting grid, Monaco Harbour, and eleven hours of VIP hospitality each day.",
  intro:
    "Experience the most iconic event on the F1 calendar from our exclusive terrace on the start/finish straight. Witness the adrenaline-fueled start, the final-lap showdown, and everything in between — with big-screen coverage so you never miss a moment.",
  video: {
    src: "/monaco/monaco-2025.mp4",
    poster: "/monaco/page3-img8.jpg",
    label: "Monaco 2025 Highlights",
    caption: "Relive last year’s Velocity Terrace — the energy, the views, the party.",
  },
  heroImage: "/monaco/page3-img8.jpg",
  inclusions: [
    "Two full days of racing from Velocity Terrace with sublime track and Monaco Harbour views",
    "Eleven hours of VIP hospitality daily (11am – 10pm)",
    "Open bar — Champagne, specially selected wines, beers, spirits & soft drinks",
    "Traditional French breakfast on arrival — pastries & coffee",
    "Luxury appetisers, finger food & grilled Italian and Mediterranean cuisine served throughout the day",
    "High-end music and entertainment all day",
    "Big-screen race viewing so you never miss the action",
    "Private after-race party with VIPs & celebrities, live sets from international DJs (8pm – 10pm)",
    "Complimentary bar & luxury snacks at the after-party",
  ],
  highlights: [
    { label: "Start/Finish Grid", detail: "Directly overlooking the starting grid" },
    { label: "Harbour Views", detail: "Panoramic Monaco Harbour backdrop" },
    { label: "11 Hours Daily", detail: "11am – 10pm VIP access both days" },
    { label: "After-Party", detail: "8pm – 10pm with international DJs" },
  ],
  experiences: [
    {
      id: "views",
      title: "Trackside Views",
      subtitle: "Start/Finish Straight",
      description:
        "Elevated over the starting grid on the legendary start/finish straight. Cars scream past metres below while you take in Monaco Harbour — the best seat at the most iconic race on earth.",
      image: "/monaco/page3-img8.jpg",
    },
    {
      id: "hospitality",
      title: "All-Day Hospitality",
      subtitle: "11am – 10pm",
      description:
        "French breakfast on arrival, then luxury appetisers, finger food and grilled Italian & Mediterranean cuisine — with Champagne, premium wines, spirits and beers on tap from open to close.",
      image: "/monaco/page4-img15.jpg",
    },
    {
      id: "party",
      title: "The After-Party",
      subtitle: "8pm – 10pm",
      description:
        "When the chequered flag drops, the terrace transforms. Mingle with VIPs and celebrities over complimentary drinks and luxury snacks while international DJs keep the party going.",
      image: "/monaco/page4-img17.jpg",
    },
  ],
  /** Unified media carousel: video first, then brochure images */
  mediaSlides: [
    {
      type: "video" as const,
      src: "/monaco/monaco-2025.mp4",
      poster: "/monaco/page3-img8.jpg",
      title: "Monaco 2025 Highlights",
    },
    { type: "image" as const, src: "/monaco/page3-img8.jpg", title: "Terrace Views" },
    { type: "image" as const, src: "/monaco/page4-img15.jpg", title: "Gourmet Terrace" },
    { type: "image" as const, src: "/monaco/page3-img9.jpg", title: "Premium Bar" },
    { type: "image" as const, src: "/monaco/page4-img17.jpg", title: "The Vibe" },
    { type: "image" as const, src: "/monaco/page4-img21.jpg", title: "Pit Lane Views" },
    { type: "image" as const, src: "/monaco/page1-img0.jpg", title: "Race Action" },
    { type: "image" as const, src: "/monaco/page4-img11.jpg", title: "Behind the Scenes" },
    { type: "image" as const, src: "/monaco/page2-img4.jpg", title: "Starting Grid" },
    { type: "image" as const, src: "/monaco/page4-img13.jpg", title: "Monaco Magic" },
    { type: "image" as const, src: "/monaco/page4-img20.jpg", title: "Trackside Energy" },
    { type: "image" as const, src: "/monaco/page4-img18.jpg", title: "The Experience" },
    { type: "image" as const, src: "/monaco/page4-img22.jpg", title: "VIP Terrace" },
  ],
  gallery: [
    { type: "video" as const, src: "/monaco/monaco-2025.mp4", poster: "/monaco/page3-img8.jpg", title: "Monaco 2025", span: "col-span-2 row-span-2" },
    { type: "image" as const, src: "/monaco/page3-img8.jpg", title: "Terrace Views", span: "col-span-1 row-span-1" },
    { type: "image" as const, src: "/monaco/page4-img15.jpg", title: "Gourmet Terrace", span: "col-span-1 row-span-1" },
    { type: "image" as const, src: "/monaco/page3-img9.jpg", title: "Premium Bar", span: "col-span-1 row-span-1" },
    { type: "image" as const, src: "/monaco/page4-img17.jpg", title: "The Vibe", span: "col-span-1 row-span-1" },
    { type: "image" as const, src: "/monaco/page4-img21.jpg", title: "Pit Lane Drama", span: "col-span-1 row-span-1" },
    { type: "image" as const, src: "/monaco/page1-img0.jpg", title: "Race Action", span: "col-span-1 row-span-1" },
    { type: "image" as const, src: "/monaco/page4-img11.jpg", title: "Behind the Scenes", span: "col-span-2 row-span-1" },
    { type: "image" as const, src: "/monaco/page2-img4.jpg", title: "Starting Grid", span: "col-span-1 row-span-1" },
    { type: "image" as const, src: "/monaco/page4-img13.jpg", title: "Monaco Magic", span: "col-span-1 row-span-1" },
  ],
}
