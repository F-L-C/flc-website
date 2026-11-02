'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@/components/ui/Button'

const ScriptParticles = dynamic(() => import('./ScriptParticles'), { ssr: false })

const SCRIPTS = [
  { key: 'en', lines: ['Foreign', 'Language', 'Club'] },
  { key: 'ja', lines: ['外国語', 'クラブ', ''] },
  { key: 'hi', lines: ['विदेशी भाषा', 'क्लब', ''] },
  { key: 'fr', lines: ['Club de', 'Langues', 'Étrangères'] },
  { key: 'it', lines: ['Club di', 'Lingue', 'Straniere'] },
  { key: 'de', lines: ['Fremd', 'sprachen', 'Club'] },
  { key: 'ru', lines: ['Клуб', 'иностранных', 'языков'] },
  { key: 'es', lines: ['Club de', 'Idiomas', 'Extranjeros'] },
]

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function HeroSection() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex(i => (i + 1) % SCRIPTS.length)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  const current = SCRIPTS[index]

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

        <AnimatePresence mode="wait">
          <motion.h1
            key={current.key}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-6xl md:text-8xl font-bold text-text-dark leading-tight"
          >
            {current.lines[0]}
            {current.lines[1] && <><br />{current.lines[1]}</>}
            {current.lines[2] && <><br />{current.lines[2]}</>}
          </motion.h1>
        </AnimatePresence>

        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 font-body text-xl text-text-dark/70"
        >
          To Foster Lifelong Passion For Language Learning
        </motion.p>
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <Button href="/languages">Explore Languages</Button>
          <Button href="/community" variant="outline">Meet the Club</Button>
        </motion.div>
      </div>
    </section>
  )
}
