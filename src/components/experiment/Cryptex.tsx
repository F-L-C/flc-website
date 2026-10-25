'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Props {
  languages: { name: string; nativeScript: string; slug: string }[]
  onSelect: (index: number) => void
}

export default function Cryptex({ languages, onSelect }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const selectRef = useRef(onSelect)
  selectRef.current = onSelect

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const W = mount.clientWidth, H = mount.clientHeight
    if (W === 0 || H === 0) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 100)
    camera.position.set(0, 0, 6)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xF5F3ED, 0.5))
    const dl = new THREE.DirectionalLight(0xF5F3ED, 0.8)
    dl.position.set(3, 2, 5)
    scene.add(dl)

    const group = new THREE.Group()
    scene.add(group)

    const count = languages.length
    const radius = 1.8
    const textures: THREE.CanvasTexture[] = []
    const meshes: THREE.Mesh[] = []

    // Build cylinder segments with text textures
    languages.forEach((lang, i) => {
      const canvas = document.createElement('canvas')
      canvas.width = 512
      canvas.height = 128
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle = '#0D292A'
      ctx.fillRect(0, 0, 512, 128)
      // Language name
      ctx.font = 'bold 48px serif'
      ctx.fillStyle = '#F5F3ED'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(lang.name.toUpperCase(), 256, 50)
      // Native script
      ctx.font = '24px serif'
      ctx.fillStyle = '#17636A'
      ctx.fillText(lang.nativeScript, 256, 95)

      const tex = new THREE.CanvasTexture(canvas)
      tex.needsUpdate = true
      textures.push(tex)

      const angle = (i / count) * Math.PI * 2
      const segHeight = 1.2
      const geo = new THREE.PlaneGeometry(3.2, segHeight)
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        transparent: true,
        roughness: 0.3,
        metalness: 0.1,
      })
      const mesh = new THREE.Mesh(geo, mat)

      // Position on cylinder surface
      mesh.position.set(
        0,
        Math.sin(angle) * radius,
        -Math.cos(angle) * radius,
      )
      mesh.rotation.x = angle
      group.add(mesh)
      meshes.push(mesh)
    })

    // Drag interaction
    let rotX = 0
    let targetRotX = 0
    let velocity = 0
    let isDragging = false
    let lastY = 0

    const onDown = (e: MouseEvent) => {
      isDragging = true
      lastY = e.clientY
      velocity = 0
      mount.style.cursor = 'grabbing'
    }
    const onMove = (e: MouseEvent) => {
      if (!isDragging) return
      const dy = e.clientY - lastY
      velocity = dy * 0.008
      targetRotX += velocity
      lastY = e.clientY
    }
    const onUp = () => {
      isDragging = false
      mount.style.cursor = 'grab'
      // Snap to nearest language
      const step = (Math.PI * 2) / count
      const snapped = Math.round(targetRotX / step) * step
      targetRotX = snapped
      const idx = ((Math.round(-snapped / step) % count) + count) % count
      selectRef.current(idx)
    }

    // Touch support
    const onTouchStart = (e: TouchEvent) => {
      isDragging = true
      lastY = e.touches[0].clientY
      velocity = 0
    }
    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging) return
      const dy = e.touches[0].clientY - lastY
      velocity = dy * 0.008
      targetRotX += velocity
      lastY = e.touches[0].clientY
    }
    const onTouchEnd = () => {
      isDragging = false
      const step = (Math.PI * 2) / count
      const snapped = Math.round(targetRotX / step) * step
      targetRotX = snapped
      const idx = ((Math.round(-snapped / step) % count) + count) % count
      selectRef.current(idx)
    }

    mount.addEventListener('mousedown', onDown)
    mount.addEventListener('mousemove', onMove)
    mount.addEventListener('mouseup', onUp)
    mount.addEventListener('mouseleave', () => { if (isDragging) onUp() })
    mount.addEventListener('touchstart', onTouchStart, { passive: true })
    mount.addEventListener('touchmove', onTouchMove, { passive: true })
    mount.addEventListener('touchend', onTouchEnd)

    let visible = true
    const obs = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.05 })
    obs.observe(mount)

    let animId = 0
    const animate = () => {
      animId = requestAnimationFrame(animate)
      if (!visible) return

      if (!isDragging) {
        velocity *= 0.92
        targetRotX += velocity
      }
      rotX += (targetRotX - rotX) * 0.12
      group.rotation.x = rotX

      // Highlight front-facing segment
      meshes.forEach((m, i) => {
        const mat = m.material as THREE.MeshStandardMaterial
        const angle = rotX + (i / count) * Math.PI * 2
        const facing = Math.cos(angle)
        mat.opacity = 0.3 + facing * 0.7
        mat.emissive = new THREE.Color(facing > 0.8 ? 0x17636A : 0x000000)
        mat.emissiveIntensity = facing > 0.8 ? 0.15 : 0
      })

      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight
      if (w === 0 || h === 0) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    mount.style.cursor = 'grab'

    return () => {
      cancelAnimationFrame(animId)
      obs.disconnect()
      mount.removeEventListener('mousedown', onDown)
      mount.removeEventListener('mousemove', onMove)
      mount.removeEventListener('mouseup', onUp)
      mount.removeEventListener('touchstart', onTouchStart)
      mount.removeEventListener('touchmove', onTouchMove)
      mount.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('resize', onResize)
      meshes.forEach(m => { m.geometry.dispose(); (m.material as THREE.Material).dispose() })
      textures.forEach(t => t.dispose())
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [languages])

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />
}
