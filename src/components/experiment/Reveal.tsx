'use client'

import { useEffect, useRef, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  as?: 'div' | 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'section'
  delay?: number
  mask?: boolean
}

export default function Reveal({ children, className = '', as: Tag = 'div', delay = 0, mask = false }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      if (mask) el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            if (mask) {
              el.classList.add('is-visible')
            } else {
              el.style.opacity = '1'
              el.style.transform = 'translateY(0)'
            }
          }, delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay, mask])

  const style = mask
    ? undefined
    : { opacity: 0, transform: 'translateY(32px)', transition: `opacity 0.8s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms` }

  return (
    <Tag
      ref={ref as never}
      className={`${mask ? 'reveal-mask' : ''} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  )
}
