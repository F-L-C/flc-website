'use client'
import Image from 'next/image'
import Tag from '@/components/ui/Tag'
import type { Member } from '@/lib/types'

export default function MemberCard({ member }: { member: Member }) {
  return (
    <div className="group h-72 [perspective:1000px]">
      <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl overflow-hidden border border-muted">
          <div className="relative w-full h-2/3">
            <Image src={member.photo} alt={member.name} fill className="object-cover" />
          </div>
          <div className="p-4 bg-white">
            <h3 className="font-heading text-lg font-semibold text-text-dark">{member.name}</h3>
            <p className="font-body text-sm text-text-dark/60">{member.role}</p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl overflow-hidden border border-primary"
          style={{ backgroundImage: `url(${member.gifPhoto})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-primary/80 p-5 flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-lg font-bold text-white">{member.name}</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {member.languages.map(l => (
                  <Tag key={l} label={l} className="border-white/40 text-white text-[10px]" />
                ))}
              </div>
            </div>
            <p className="font-body text-sm text-white/80 italic">"{member.funFact}"</p>
          </div>
        </div>
      </div>
    </div>
  )
}
