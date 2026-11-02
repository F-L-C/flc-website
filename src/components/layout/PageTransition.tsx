'use client'

import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <>
      {children}

      {/* Curtain overlay — remounts per route via the key, plays intro each time.
          Lottie child was removed because its SVG child manipulation raced React 19's
          reconciler on unmount and threw NotFoundError. */}
      <motion.div
        key={pathname + '-curtain'}
        className="fixed inset-0 z-[9999] bg-primary origin-top pointer-events-none"
        initial={{ scaleY: 1 }}
        animate={{
          scaleY: [1, 1, 0],
          transition: {
            duration: 1.6,
            delay: 0.1,
            times: [0, 0.4, 1],
            ease: ['linear', [0.22, 1, 0.36, 1]],
          },
        }}
      />
    </>
  )
}
