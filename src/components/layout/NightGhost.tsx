'use client'

import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lottie, { type LottieRefCurrentProps } from 'lottie-react'
import noFaceAnimation from '@/lib/lottie/no-face-baby.json'
import { isNightHour, isVisiblePhase } from '@/lib/time-animations'

export default function NightGhost() {
  const pathname = usePathname()
  const [show, setShow] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const lottieRef = useRef<LottieRefCurrentProps>(null)

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)

    if (pathname !== '/') {
      setShow(false)
      return
    }

    const isDebug =
      process.env.NODE_ENV === 'development' &&
      new URLSearchParams(window.location.search).has('flc_debug')

    function tick() {
      const nightOk = isDebug || isNightHour(new Date())
      setShow(nightOk && isVisiblePhase(Date.now()))
    }

    tick()
    intervalRef.current = setInterval(tick, 15_000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [pathname])

  // Play/pause the Lottie imperatively — autoplay prop only takes effect on mount
  useEffect(() => {
    if (show) {
      lottieRef.current?.play()
    } else {
      lottieRef.current?.pause()
    }
  }, [show])

  // Always render the div on the home page so the 3s CSS opacity transition works
  // smoothly in both directions. The div is invisible (opacity 0) when show is false.
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        bottom: 16,
        left: 16,
        width: 'clamp(80px, 10vw, 120px)',
        height: 'clamp(80px, 10vw, 120px)',
        opacity: show ? 0.75 : 0,
        transition: 'opacity 3s ease',
        pointerEvents: 'none',
        zIndex: 9997,
      }}
    >
      <Lottie
        lottieRef={lottieRef}
        animationData={noFaceAnimation}
        loop={true}
        autoplay={false}
        style={{ background: 'transparent' }}
      />
    </div>
  )
}
