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

    // Delay start until the page-transition curtain has fully lifted (~3s).
    // Then: play 6s, fade 0.5s, height collapse 0.7s → unmount.
    // NOTE: inner timer offsets are coupled to the transition durations below — change both together
    let fadeTimer:  ReturnType<typeof setTimeout> | undefined
    let closeTimer: ReturnType<typeof setTimeout> | undefined

    const startTimer = setTimeout(() => {
      setVisible(true)
      fadeTimer  = setTimeout(() => setFading(true), 6000)
      closeTimer = setTimeout(() => {
        setVisible(false)
        if (!isDev) localStorage.setItem('flc_members_banner_seen', String(Date.now()))
      }, 7200)
    }, 3000)

    return () => {
      clearTimeout(startTimer)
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
        maxHeight: fading ? 0 : '40vh',
        overflow: 'hidden',
        opacity: fading ? 0 : 1,
        // opacity fades first (0.5s), then maxHeight collapses (0.7s) after a small delay
        transition: fading
          ? 'opacity 0.5s ease, max-height 0.7s ease 0.5s'
          : 'none',
        marginBottom: fading ? 0 : '1rem',
      }}
    >
      <Lottie
        animationData={bannerAnimation}
        loop={false}
        style={{ width: '100%', aspectRatio: '4635 / 1710' }}
      />
    </div>
  )
}
