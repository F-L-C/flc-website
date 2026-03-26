'use client'
import YARLightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

interface Props {
  slides: { src: string; alt?: string }[]
  open: boolean
  index: number
  onClose: () => void
}

export default function Lightbox({ slides, open, index, onClose }: Props) {
  return (
    <YARLightbox
      open={open}
      close={onClose}
      index={index}
      slides={slides}
    />
  )
}
