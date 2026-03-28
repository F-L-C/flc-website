'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  title: string
  subtitle?: string
  center?: boolean
}

export default function SectionHeading({ title, subtitle, center = false }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const heading = el.querySelector('h2')
    const sub = el.querySelector('p')
    const bar = el.querySelector('[data-bar]')

    gsap.set([heading, sub, bar].filter(Boolean), {
      clipPath: 'inset(0 0 100% 0)',
      opacity: 0,
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    })

    tl.to(heading, {
      clipPath: 'inset(0 0 0% 0)',
      opacity: 1,
      duration: 0.7,
      ease: 'power3.out',
    })

    if (sub) {
      tl.to(sub, {
        clipPath: 'inset(0 0 0% 0)',
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
      }, '-=0.3')
    }

    if (bar) {
      tl.to(bar, {
        clipPath: 'inset(0 0 0% 0)',
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out',
      }, '-=0.3')
    }

    return () => { tl.kill() }
  }, [])

  return (
    <div ref={ref} className={`mb-10 ${center ? 'text-center' : ''}`}>
      <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-dark pb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 font-body text-text-dark/60 text-lg">{subtitle}</p>
      )}
      <div
        data-bar
        className={`mt-4 h-1 w-16 bg-primary rounded-full ${center ? 'mx-auto' : ''}`}
      />
    </div>
  )
}
