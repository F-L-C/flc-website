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
          animate={{ scaleY: 0, transition: { duration: 1.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ scaleY: 1, transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } }}
        >
          <Lottie
            animationData={translateAnimation}
            loop={false}
            aria-hidden="true"
            style={{ width: 160, height: 160 }}
          />
        </motion.div>
      </AnimatePresence>
    </>
  )
}
