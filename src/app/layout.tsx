import type { Metadata } from 'next'
import { Cormorant_Garamond } from 'next/font/google'
import { DM_Sans } from 'next/font/google'
import './globals.css'
import Nav from '@/components/experiment/Nav'
import ClosingFooter from '@/components/experiment/ClosingFooter'
import ThemeProvider from '@/components/experiment/ThemeProvider'
import RosettaCursor from '@/components/experiment/RosettaCursor'
import SmoothScroll from '@/components/layout/SmoothScroll'
import EasterEggs from '@/components/layout/EasterEggs'
import PageTransition from '@/components/layout/PageTransition'
import NightGhost from '@/components/layout/NightGhost'
import WitchFly from '@/components/layout/WitchFly'
import PublicChrome from '@/components/layout/PublicChrome'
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
        <PublicChrome
          adminChildren={
            <>
              {children}
              <Analytics />
            </>
          }
        >
          <ThemeProvider>
            <SmoothScroll />
            <RosettaCursor />
            <EasterEggs />
            <NightGhost />
            <WitchFly />
            <Nav />
            <PageTransition>
              <main className="flex-1">{children}</main>
            </PageTransition>
            <ClosingFooter />
            <Analytics />
          </ThemeProvider>
        </PublicChrome>
      </body>
    </html>
  )
}
