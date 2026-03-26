'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const GLYPHS = [
  '語', '学', '習',
  'á', 'é', 'ñ',
  'è', 'â', 'ç',
  'ü', 'ö', 'ä',
  'à', 'è', 'ì',
]

function makeGlyphTexture(glyph: string): THREE.CanvasTexture {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  ctx.clearRect(0, 0, size, size)
  ctx.fillStyle = '#145a62'
  ctx.font = `bold ${size * 0.6}px serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(glyph, size / 2, size / 2)
  return new THREE.CanvasTexture(canvas)
}

export default function ScriptParticles() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // WebGL support check
    const testCanvas = document.createElement('canvas')
    const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')
    if (!gl) return

    const W = mount.clientWidth
    const H = mount.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const particles: { mesh: THREE.Mesh; vx: number; vy: number; rotSpeed: number }[] = []

    GLYPHS.forEach(glyph => {
      const texture = makeGlyphTexture(glyph)
      for (let k = 0; k < 3; k++) {
        const mat = new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
          opacity: 0.15 + Math.random() * 0.1,
          depthWrite: false,
        })
        const geo = new THREE.PlaneGeometry(0.4, 0.4)
        const mesh = new THREE.Mesh(geo, mat)
        mesh.position.set(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 4,
        )
        scene.add(mesh)
        particles.push({
          mesh,
          vx: (Math.random() - 0.5) * 0.002,
          vy: (Math.random() - 0.5) * 0.002,
          rotSpeed: (Math.random() - 0.5) * 0.005,
        })
      }
    })

    const mouse = { x: 0, y: 0 }
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      particles.forEach(p => {
        p.mesh.position.x += p.vx + mouse.x * 0.003
        p.mesh.position.y += p.vy + mouse.y * 0.003
        p.mesh.rotation.y += p.rotSpeed
        if (p.mesh.position.x > 5.5) p.mesh.position.x = -5.5
        if (p.mesh.position.x < -5.5) p.mesh.position.x = 5.5
        if (p.mesh.position.y > 4.5) p.mesh.position.y = -4.5
        if (p.mesh.position.y < -4.5) p.mesh.position.y = 4.5
      })
      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      const W2 = mount.clientWidth
      const H2 = mount.clientHeight
      camera.aspect = W2 / H2
      camera.updateProjectionMatrix()
      renderer.setSize(W2, H2)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  )
}
