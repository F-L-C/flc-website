'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import Lottie from 'lottie-react'
import translateAnimation from '@/lib/lottie/translate.json'

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div key={pathname + '-content'}>
          {children}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        <motion.div
          key={pathname + '-curtain'}
          className="fixed inset-0 z-[9999] bg-primary origin-top pointer-events-none flex items-center justify-center"
          initial={{ scaleY: 1 }}
          animate={{
            // Hold at full coverage (scaleY 1) for 1.4s so the Lottie plays through,
            // then lift smoothly over 1.3s. Total: 2.7s + 0.15s delay ≈ 3s.
            scaleY: [1, 1, 0],
            transition: {
              duration: 2.7,
              delay: 0.15,
              times: [0, 0.52, 1],
              ease: ['linear', [0.22, 1, 0.36, 1]],
            },
          }}
          exit={{ scaleY: 1, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
        >
          {/* Lottie fades out just before the curtain starts lifting */}
          <motion.div
            animate={{ opacity: [1, 1, 0] }}
            transition={{ duration: 2.7, delay: 0.15, times: [0, 0.41, 0.56] }}
          >
            <Lottie
              animationData={translateAnimation}
              loop={false}
              aria-hidden="true"
              style={{ width: 160, height: 160 }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </>
  )
}
