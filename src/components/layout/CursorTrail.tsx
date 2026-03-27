'use client'

import { useEffect } from 'react'

const CHARS = [
  // Japanese hiragana
  'あ','い','う','え','お','か','き','く','け','こ','さ','し','す','せ','そ','な','に','ぬ','ね','の','は',
  // Japanese katakana
  'ア','イ','ウ','エ','オ','カ','キ','ク','ケ','コ',
  // Devanagari (Hindi)
  'अ','आ','इ','ई','उ','ऊ','क','ख','ग','घ','च','छ','ज','झ',
  // Cyrillic (Russian)
  'А','Б','В','Г','Д','Е','Ж','З','И','К','Л','М','Н','О','П','Р','С','Т','У','Ф','Х','Ц','Ч','Ш','Щ',
  // Latin accented (French/Italian/German/Spanish)
  'à','á','â','ä','æ','ç','è','é','ê','ë','ì','í','î','ï','ñ','ò','ó','ô','ö','ù','ú','û','ü','ý',
]

export default function CursorTrail() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if ('ontouchstart' in window) return

    let lastSpawn = 0

    const getCharColor = (x: number, y: number): string => {
      let node = document.elementFromPoint(x, y) as Element | null
      while (node) {
        const bg = window.getComputedStyle(node).backgroundColor
        if (bg === 'rgb(20, 90, 98)') return '#ffffff'
        node = node.parentElement
      }
      return '#145a62'
    }

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastSpawn < 80) return
      lastSpawn = now

      const char = CHARS[Math.floor(Math.random() * CHARS.length)]
      const rotate = Math.floor(Math.random() * 31) - 15 // -15 to +15 deg

      const span = document.createElement('span')
      span.textContent = char
      span.className = 'cursor-trail-char'
      span.style.left = `${e.clientX}px`
      span.style.top = `${e.clientY}px`
      span.style.setProperty('--trail-rotate', `${rotate}deg`)
      span.style.color = getCharColor(e.clientX, e.clientY)

      document.body.appendChild(span)
      setTimeout(() => span.remove(), 800)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return null
}
