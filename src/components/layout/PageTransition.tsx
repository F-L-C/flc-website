'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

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
          className="fixed inset-0 z-[9999] bg-primary origin-top pointer-events-none"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0, transition: { duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ scaleY: 1, transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } }}
        />
      </AnimatePresence>
    </>
  )
}
