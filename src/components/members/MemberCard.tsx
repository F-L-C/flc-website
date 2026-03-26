'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Member } from '@/lib/types'

export default function MemberCard({ member }: { member: Member }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="member-card relative h-80"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="member-card-inner relative w-full h-full">
        {/* Front */}
        <div className="member-card-front absolute inset-0 rounded-2xl overflow-hidden bg-white border border-primary/10 shadow-sm flex flex-col items-center justify-center p-6">
          <div className="relative w-24 h-24 rounded-full overflow-hidden mb-3">
            <Image src={member.photo} alt={member.name} fill className="object-cover" />
          </div>
          <h3 className="font-heading text-xl font-semibold text-text-dark">{member.name}</h3>
          <p className="font-body text-sm text-primary mt-1">{member.role}</p>
        </div>

        {/* Back */}
        <div className="member-card-back absolute inset-0 rounded-2xl overflow-hidden bg-primary text-white p-6">
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ delay: hovered ? 0.3 : 0, duration: 0.25 }}
            className="h-full flex flex-col justify-between"
          >
            <div className="relative w-16 h-16 rounded-full overflow-hidden mb-3">
              <Image src={member.gifPhoto} alt={member.name} fill className="object-cover" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60 mb-1">Languages</p>
              <p className="text-sm font-body capitalize">{member.languages.join(', ')}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60 mb-1">Fun Fact</p>
              <p className="text-sm font-body italic">"{member.funFact}"</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
