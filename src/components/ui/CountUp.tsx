'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  end: number
  suffix?: string
  duration?: number
}

export default function CountUp({ end, suffix = '', duration = 2 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const triggered = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    el.textContent = '0' + suffix

    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      onEnter: () => {
        if (triggered.current) return
        triggered.current = true

        const obj = { val: 0 }
        gsap.to(obj, {
          val: end,
          duration,
          ease: 'power1.inOut',
          onUpdate() {
            el.textContent = Math.round(obj.val) + suffix
          },
        })
      },
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [end, suffix, duration])

  return <span ref={ref}>0{suffix}</span>
}
