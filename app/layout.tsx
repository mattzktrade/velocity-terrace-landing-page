import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair"
})

export const metadata: Metadata = {
  title: 'Velocity Terrace | Premium F1 Hospitality Experience',
  description: 'Experience Formula 1 like never before. Premium hospitality meets world-class entertainment at Monaco GP, Singapore GP & Abu Dhabi GP. DJs, gourmet dining, open bar & unforgettable views.',
  keywords: ['F1 hospitality', 'Monaco GP', 'Singapore GP', 'Abu Dhabi GP', 'VIP F1 experience', 'Formula 1 packages', 'luxury hospitality'],
  openGraph: {
    title: 'Velocity Terrace | Premium F1 Hospitality Experience',
    description: 'Premium F1 hospitality meets world-class entertainment. Monaco GP, Singapore GP & Abu Dhabi GP.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
