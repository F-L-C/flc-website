'use client'

import { useState, useEffect } from 'react'
import Lottie from 'lottie-react'
import witchAnimation from '@/lib/lottie/ghibli-witch.json'
import { isWitchHour } from '@/lib/time-animations'

export default function WitchFly() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const isDebug =
      process.env.NODE_ENV === 'development' &&
      new URLSearchParams(window.location.search).has('flc_debug')

    const timeOk  = isDebug || isWitchHour(new Date())
    const notSeen = isDebug || !sessionStorage.getItem('flc_witch_seen')

    if (!timeOk || !notSeen) return

    setActive(true)
    const t = setTimeout(() => {
      setActive(false)
      if (!isDebug) sessionStorage.setItem('flc_witch_seen', '1')
    }, 2000)
    return () => clearTimeout(t)
  }, [])

  if (!active) return null

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        bottom: 0,
        right: 0,
        width: 'clamp(90px, 12vw, 140px)',
        height: 'clamp(90px, 12vw, 140px)',
        animation: 'witch-fly 2s ease-in forwards',
        pointerEvents: 'none',
        zIndex: 9998,
      }}
    >
      <Lottie animationData={witchAnimation} loop={false} />
    </div>
  )
}
