import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SmoothScroll from '@/components/layout/SmoothScroll'
import CursorTrail from '@/components/layout/CursorTrail'
import EasterEggs from '@/components/layout/EasterEggs'
import PageTransition from '@/components/layout/PageTransition'
import NightGhost from '@/components/layout/NightGhost'
import WitchFly from '@/components/layout/WitchFly'
import LinguaMascot from '@/components/mascot/LinguaMascot'
import EventPopup from '@/components/layout/EventPopup'
import { Analytics } from '@vercel/analytics/next'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Foreign Language Club — MITAOE',
  description: 'To Foster Lifelong Passion For Language Learning - MIT Academy of Engineering, Alandi',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased" suppressHydrationWarning>
        <SmoothScroll />
        <CursorTrail />
        <EasterEggs />
        <NightGhost />
        <WitchFly />
        <Navbar />
        <PageTransition>
          <main className="flex-1">{children}</main>
        </PageTransition>
        <Footer />
        <LinguaMascot />
        <EventPopup />
        <Analytics />
      </body>
    </html>
  )
}
