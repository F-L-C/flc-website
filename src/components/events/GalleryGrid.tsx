'use client'
import { useState } from 'react'
import Image from 'next/image'
import Lightbox from './Lightbox'
import type { GalleryImage } from '@/lib/types'

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const slides = images.map(img => ({ src: img.src, alt: img.caption }))

  return (
    <>
      <div className="columns-1 sm:columns-2 md:columns-3 gap-4">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => { setLightboxIndex(i); setLightboxOpen(true) }}
            className="block mb-4 w-full rounded-xl overflow-hidden group focus-visible:outline-2 focus-visible:outline-primary"
            aria-label={`Open photo: ${img.caption}`}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={img.src}
                alt={img.caption}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="mt-1 text-xs font-body text-text-dark/50 text-left px-1">{img.caption}</p>
          </button>
        ))}
      </div>
      <Lightbox
        slides={slides}
        open={lightboxOpen}
        index={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  )
}
