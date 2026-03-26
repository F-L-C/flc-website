'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'

const ScriptParticles = dynamic(() => import('./ScriptParticles'), { ssr: false })

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-muted">
      <ScriptParticles />
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4"
        >
          MIT Academy of Engineering, Alandi
        </motion.p>
        <motion.h1
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-heading text-6xl md:text-8xl font-bold text-text-dark leading-tight"
        >
          Foreign<br />Language<br />Club
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 font-body text-xl text-text-dark/70"
        >
          Life Long Language Learning
        </motion.p>
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <Button href="/languages">Explore Languages</Button>
          <Button href="/members" variant="outline">Meet the Club</Button>
        </motion.div>
      </div>
    </section>
  )
}
