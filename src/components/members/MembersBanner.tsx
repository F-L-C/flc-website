'use client'

import { useState, useEffect } from 'react'
import Lottie from 'lottie-react'
import bannerAnimation from '@/lib/lottie/landing-banner.json'

export default function MembersBanner() {
  const [visible, setVisible] = useState(false)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const isDev = process.env.NODE_ENV === 'development'
    // 24-hour expiry via localStorage timestamp; always show in dev
    if (!isDev) {
      const EXPIRY_MS = 24 * 60 * 60 * 1000
      const last = localStorage.getItem('flc_members_banner_seen')
      if (last && Date.now() - Number(last) < EXPIRY_MS) return
    }

    setVisible(true)
    // Start fade at 6s, remove at 6.5s
    // NOTE: 6000/6500 are coupled to transition: 'opacity 0.5s ease' — change both together
    const fadeTimer = setTimeout(() => setFading(true), 6000)
    const closeTimer = setTimeout(() => {
      setVisible(false)
      if (!isDev) localStorage.setItem('flc_members_banner_seen', String(Date.now()))
    }, 6500)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(closeTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        aspectRatio: '4635 / 1710',
        maxHeight: '40vh',
        overflow: 'hidden',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.5s ease',
        marginBottom: '1rem',
      }}
    >
      <Lottie
        animationData={bannerAnimation}
        loop={false}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  )
}
