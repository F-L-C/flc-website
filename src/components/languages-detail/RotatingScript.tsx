'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function RotatingScript({
  scripts,
}: {
  scripts: string[]
}) {
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setI(x => (x + 1) % scripts.length), 5200)
    return () => clearInterval(id)
  }, [scripts.length])

  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      aria-hidden="true"
    >
      <motion.span
        key={i}
        className="font-heading font-bold leading-none"
        style={{
          fontSize: 'clamp(12rem, 32vw, 32rem)',
          color: 'var(--accent-display, var(--t-fg))',
          letterSpacing: '-0.04em',
          whiteSpace: 'nowrap',
        }}
        initial={{ opacity: 0, scale: 1.08, clipPath: 'inset(0 100% 0 0)' }}
        animate={{ opacity: 0.07, scale: 1, clipPath: 'inset(0 0 0 0)' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {scripts[i]}
      </motion.span>
    </div>
  )
}
