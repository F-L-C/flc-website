'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Props {
  languages: { name: string; nativeScript: string; slug: string }[]
  onSelect: (index: number) => void
  active?: number
}

/**
 * Fully-controlled cryptex: the `active` prop IS the source of truth for
 * what shows at the front. Internal rotation state always converges to
 * -active * step; drag only adds a temporary `dragOffset` while the pointer
 * is down. On release, we compute the nearest index from the dragged
 * position and report it via onSelect — the parent then updates `active`,
 * which drives the real target rotation. No separate internal "snapped"
 * state means no way to desync from the parent.
 */
export default function Cryptex({ languages, onSelect, active = 0 }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const selectRef = useRef(onSelect); selectRef.current = onSelect
  // Live active prop readable from inside the animate() closure.
  const activeRef = useRef(active); activeRef.current = active

  useEffect(() => {
    if (!mountRef.current) return
    const mount: HTMLDivElement = mountRef.current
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
    dl.position.set(3, 2, 5); scene.add(dl)

    const group = new THREE.Group()
    scene.add(group)

    const count = languages.length
    const radius = 1.8
    const step = (Math.PI * 2) / count
    const textures: THREE.CanvasTexture[] = []
    const meshes: THREE.Mesh[] = []

    languages.forEach((lang, i) => {
      const canvas = document.createElement('canvas')
      canvas.width = 512; canvas.height = 128
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle = '#0D292A'
      ctx.fillRect(0, 0, 512, 128)
      ctx.font = 'bold 48px serif'
      ctx.fillStyle = '#F5F3ED'
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText(lang.name.toUpperCase(), 256, 50)
      ctx.font = '24px serif'
      ctx.fillStyle = '#17636A'
      ctx.fillText(lang.nativeScript, 256, 95)

      const tex = new THREE.CanvasTexture(canvas)
      textures.push(tex)

      const angle = (i / count) * Math.PI * 2
      const geo = new THREE.PlaneGeometry(3.2, 1.2)
      const mat = new THREE.MeshStandardMaterial({
        map: tex, transparent: true, roughness: 0.3, metalness: 0.1,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(0, Math.sin(angle) * radius, -Math.cos(angle) * radius)
      mesh.rotation.x = angle
      group.add(mesh)
      meshes.push(mesh)
    })

    // Rotation state — rotX follows (target + dragOffset), where target is
    // derived from the activeRef prop on every frame.
    let rotX = -active * step
    let dragOffset = 0
    let isDragging = false
    let lastY = 0
    let downX = 0, downY = 0, dragged = false
    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()

    // Pick the nearest shortest-path authoritative value so we never spin the
    // long way around when active changes to a neighbor across the modulo seam.
    function authoritative(): number {
      const desired = -activeRef.current * step
      const diff = ((desired - rotX) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI
      return rotX + diff
    }

    const onDown = (e: MouseEvent) => {
      isDragging = true
      dragged = false
      downX = e.clientX; downY = e.clientY
      lastY = e.clientY
      mount.style.cursor = 'grabbing'
    }
    const onMove = (e: MouseEvent) => {
      if (!isDragging) return
      const dy = e.clientY - lastY
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 4) dragged = true
      dragOffset += dy * 0.008
      lastY = e.clientY
    }
    const onUp = (e?: MouseEvent) => {
      if (!isDragging) return
      isDragging = false
      mount.style.cursor = 'grab'
      // Click: raycast and report that mesh's index.
      if (!dragged && e) {
        const r = mount.getBoundingClientRect()
        pointer.set(
          ((e.clientX - r.left) / r.width - 0.5) * 2,
          -((e.clientY - r.top) / r.height - 0.5) * 2,
        )
        raycaster.setFromCamera(pointer, camera)
        const hits = raycaster.intersectObjects(meshes)
        if (hits.length > 0) {
          const idx = meshes.indexOf(hits[0].object as THREE.Mesh)
          if (idx >= 0 && idx !== activeRef.current) selectRef.current(idx)
        }
        dragOffset = 0
        return
      }
      // Drag release: snap offset back to zero AND report the index that
      // corresponds to the dragged position. The parent will then set the
      // authoritative `active`, which drives rotation on next frame.
      const draggedRotX = -activeRef.current * step + dragOffset
      const idx = ((Math.round(-draggedRotX / step) % count) + count) % count
      dragOffset = 0
      if (idx !== activeRef.current) selectRef.current(idx)
    }

    mount.addEventListener('mousedown', onDown)
    mount.addEventListener('mousemove', onMove)
    mount.addEventListener('mouseup', onUp as EventListener)
    mount.addEventListener('mouseleave', () => { if (isDragging) onUp() })
    // Touch
    const onTouchStart = (e: TouchEvent) => { isDragging = true; dragged = false; downX = e.touches[0].clientX; downY = e.touches[0].clientY; lastY = e.touches[0].clientY }
    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging) return
      const dy = e.touches[0].clientY - lastY
      if (Math.hypot(e.touches[0].clientX - downX, e.touches[0].clientY - downY) > 4) dragged = true
      dragOffset += dy * 0.008
      lastY = e.touches[0].clientY
    }
    const onTouchEnd = () => {
      if (!isDragging) return
      isDragging = false
      const draggedRotX = -activeRef.current * step + dragOffset
      const idx = ((Math.round(-draggedRotX / step) % count) + count) % count
      dragOffset = 0
      if (idx !== activeRef.current) selectRef.current(idx)
    }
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

      // The only truth: converge rotX toward the active-derived target
      // (plus any live drag offset). No separate "snapped" state.
      const target = isDragging ? (-activeRef.current * step + dragOffset) : authoritative()
      rotX += (target - rotX) * 0.14
      group.rotation.x = rotX

      // Highlight front-facing segment — purely a function of rotX, so the
      // visually bright mesh is always the one closest to -active*step.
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
      mount.removeEventListener('mouseup', onUp as EventListener)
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
