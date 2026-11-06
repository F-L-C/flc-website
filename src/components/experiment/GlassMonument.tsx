'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

export type MonumentShape = 'pillar' | 'tablet' | 'knot'

/** Build a Greco-Roman fluted column from thick glass. */
function buildPillar(mat: THREE.Material): THREE.Group {
  const g = new THREE.Group()
  // Base plinth
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.17, 1.4), mat)
  base.position.y = -1.2; g.add(base)
  // Base torus (echinus)
  const torus = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.66, 0.12, 32), mat)
  torus.position.y = -1.05; g.add(torus)
  // Fluted shaft
  const shaftGeo = new THREE.CylinderGeometry(0.48, 0.53, 2.1, 48, 1, false)
  const shaft = new THREE.Mesh(shaftGeo, mat)
  shaft.position.y = 0.05; g.add(shaft)
  // Capital neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.5, 0.1, 32), mat)
  neck.position.y = 1.14; g.add(neck)
  // Capital echinus
  const cap1 = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.6, 0.12, 32), mat)
  cap1.position.y = 1.24; g.add(cap1)
  // Capital abacus (square top)
  const cap2 = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.16, 1.36), mat)
  cap2.position.y = 1.38; g.add(cap2)
  return g
}

/** Tall tapered stele — like a modernized Rosetta Stone. Uses an ExtrudeGeometry
    built from a trapezoidal rounded-rect so the top is slightly narrower than
    the base (reads as a stone pillar, not a flat tile). The glyph bump map
    plus a slightly emissive glow gives the inscriptions presence even before
    the raking SpotLight hits them. */
function buildTablet(mat: THREE.MeshPhysicalMaterial): THREE.Group {
  const g = new THREE.Group()
  const h = 2.4           // tall
  const wTop = 0.95       // narrower top
  const wBot = 1.2        // wider base
  const r = 0.08
  const shape = new THREE.Shape()
  // Trapezoid rounded-rect (walk clockwise from bottom-left).
  shape.moveTo(-wBot/2 + r, -h/2)
  shape.lineTo(wBot/2 - r, -h/2)
  shape.quadraticCurveTo(wBot/2, -h/2, wBot/2 - 0.04, -h/2 + r)
  shape.lineTo(wTop/2, h/2 - r)
  shape.quadraticCurveTo(wTop/2, h/2, wTop/2 - r, h/2)
  shape.lineTo(-wTop/2 + r, h/2)
  shape.quadraticCurveTo(-wTop/2, h/2, -wTop/2, h/2 - r)
  shape.lineTo(-wBot/2 + 0.04, -h/2 + r)
  shape.quadraticCurveTo(-wBot/2, -h/2, -wBot/2 + r, -h/2)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.045,
    bevelSegments: 10,
    curveSegments: 24,
  })
  geo.center()
  const tabletMat = mat.clone()
  const glyphTex = makeGlyphTexture()
  tabletMat.bumpMap = glyphTex
  tabletMat.bumpScale = 0.18
  // Give the glyphs a faint internal glow so they read even without raking light.
  tabletMat.emissive = new THREE.Color(0x4fa6ad)
  tabletMat.emissiveIntensity = 0.25
  tabletMat.emissiveMap = glyphTex
  const tablet = new THREE.Mesh(geo, tabletMat)
  tablet.rotation.x = 0.08
  tablet.rotation.y = 0.22
  tablet.rotation.z = -0.04
  g.add(tablet)

  // Raking SpotLight — angled sharply across the face so bump grooves cast
  // tiny shadows and the inscriptions pop out dramatically.
  const rake = new THREE.SpotLight(0xffffff, 18, 8, Math.PI / 6, 0.4, 1.5)
  rake.position.set(-2.4, 1.6, 1.8)
  rake.target.position.set(0, 0, 0)
  g.add(rake)
  g.add(rake.target)

  return g
}

/** Interlocking torus-knot sculpture — unity + connection. */
function buildKnot(mat: THREE.Material): THREE.Group {
  const g = new THREE.Group()
  const geo = new THREE.TorusKnotGeometry(0.85, 0.26, 180, 32, 2, 3)
  g.add(new THREE.Mesh(geo, mat))
  return g
}

/** Procedural glyph bump map for the tablet face — generous, high-contrast
    marks organized in rows so the whole face reads as inscribed language. */
function makeGlyphTexture(size = 768): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = size; canvas.height = Math.round(size * 1.55)
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, canvas.width, canvas.height)
  // Faint top/bottom cartouche lines so the inscription reads as a sealed block.
  ctx.strokeStyle = '#303030'; ctx.lineWidth = 4
  const pad = size * 0.1
  ctx.beginPath(); ctx.moveTo(pad, pad); ctx.lineTo(size - pad, pad); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(pad, canvas.height - pad); ctx.lineTo(size - pad, canvas.height - pad); ctx.stroke()

  // Glyph grid — rows of large, deeply etched marks.
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  const rows = 11, cols = 6
  const colW = (size - pad * 2) / cols
  const rowH = (canvas.height - pad * 2.4) / rows
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = pad + c * colW + colW / 2
      const y = pad * 1.2 + r * rowH + rowH / 2
      const s = Math.min(colW, rowH) * 0.42
      ctx.save(); ctx.translate(x, y)
      // Deep ink + thick stroke so the bump map registers strongly.
      ctx.strokeStyle = '#101010'; ctx.lineWidth = 5
      const kind = (r * 3 + c * 7 + (r & 1) * 2) % 8
      ctx.beginPath()
      if (kind === 0) { ctx.moveTo(-s, -s*0.4); ctx.lineTo(s, -s*0.4); ctx.moveTo(-s*0.5, 0); ctx.lineTo(s*0.5, 0); ctx.moveTo(-s, s*0.4); ctx.lineTo(s, s*0.4) }
      else if (kind === 1) { ctx.arc(0, 0, s*0.7, 0, Math.PI*2) }
      else if (kind === 2) { ctx.moveTo(0, -s); ctx.lineTo(-s*0.7, s); ctx.lineTo(s*0.7, s); ctx.closePath() }
      else if (kind === 3) { ctx.moveTo(-s, -s); ctx.lineTo(s, s); ctx.moveTo(s, -s); ctx.lineTo(-s, s) }
      else if (kind === 4) { ctx.moveTo(-s*0.5, -s); ctx.quadraticCurveTo(s, 0, -s*0.5, s) }
      else if (kind === 5) { ctx.moveTo(-s, 0); ctx.lineTo(s, 0); ctx.moveTo(0, -s*0.7); ctx.lineTo(0, s*0.7) }
      else if (kind === 6) { ctx.arc(0, 0, s*0.7, Math.PI*0.2, Math.PI*1.8) }
      else { ctx.rect(-s*0.6, -s*0.6, s*1.2, s*1.2); ctx.moveTo(-s*0.6, -s*0.6); ctx.lineTo(s*0.6, s*0.6) }
      ctx.stroke(); ctx.restore()
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping
  tex.anisotropy = 8
  return tex
}

export default function GlassMonument({ shape }: { shape: MonumentShape }) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return
    const mount: HTMLDivElement = mountRef.current
    const W = mount.clientWidth, H = mount.clientHeight
    if (W === 0 || H === 0) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 50)
    // Camera distance tuned per shape — pillar is tall (needs more pullback
    // to avoid clipping); tablet and knot are compact and read best up close.
    const camZ = shape === 'pillar' ? 6.8 : 5.2
    camera.position.set(0, shape === 'pillar' ? 0.1 : 0.2, camZ)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    mount.appendChild(renderer.domElement)

    // Studio environment for believable glass reflections.
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

    // Lighting — ambient + key directional + right-side point light so the
    // fluted grooves and ornate base/cap of the pillar stay legible.
    scene.add(new THREE.AmbientLight(0xffffff, 0.7))
    const key = new THREE.DirectionalLight(0xffffff, 1.6)
    key.position.set(4, 5, 4); scene.add(key)
    const rightKick = new THREE.PointLight(0xf7f1e0, 2.6, 12, 1.4)
    rightKick.position.set(3.2, 0.5, 2.5); scene.add(rightKick)
    const rim = new THREE.DirectionalLight(0x17636A, 1.2)
    rim.position.set(-3, -1, 2); scene.add(rim)

    // Deep teal glass per spec — reads as a crafted glass object instead of a
    // flat white cutout. Transmission + thickness + ior give real refraction
    // against the RoomEnvironment PMREM.
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1A4D54,
      roughness: 0.15,
      metalness: 0.1,
      transmission: 0.85,
      thickness: 2.0,
      ior: 1.5,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      attenuationColor: new THREE.Color(0x1A4D54),
      attenuationDistance: 2.5,
    })

    // Outer tilt group — mouse parallax target.
    const parallax = new THREE.Group()
    scene.add(parallax)
    // Inner spin group — idle rotation + float.
    const spin = new THREE.Group()
    parallax.add(spin)

    let monument: THREE.Group
    if (shape === 'pillar') monument = buildPillar(glassMat)
    else if (shape === 'tablet') monument = buildTablet(glassMat)
    else monument = buildKnot(glassMat)
    spin.add(monument)

    // Mouse parallax — track pointer within the canvas and ease the tilt.
    const target = { x: 0, y: 0 }
    const onPointerMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect()
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    let visible = true
    const obs = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.02 })
    obs.observe(mount)

    // Use a plain performance.now() timer — THREE.Clock is deprecated in r175+.
    const startT = performance.now()
    let lastT = startT
    let animId = 0
    const animate = () => {
      animId = requestAnimationFrame(animate)
      if (!visible) return
      const now = performance.now()
      const dt = (now - lastT) / 1000
      const t = (now - startT) / 1000
      lastT = now
      if (!reduced) {
        spin.rotation.y += (shape === 'pillar' ? 0.15 : 0.28) * dt
        if (shape !== 'pillar') spin.rotation.x += 0.08 * dt
        spin.position.y = Math.sin(t * 0.6) * 0.1
      }
      parallax.rotation.x += (target.y * 0.18 - parallax.rotation.x) * 0.06
      parallax.rotation.y += (target.x * 0.22 - parallax.rotation.y) * 0.06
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
    const ro = new ResizeObserver(onResize)
    ro.observe(mount)

    return () => {
      cancelAnimationFrame(animId)
      obs.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      monument.traverse(o => {
        const m = o as THREE.Mesh
        if (m.geometry) m.geometry.dispose()
        if (m.material && (m.material as THREE.Material).dispose) {
          const mat = m.material as THREE.MeshPhysicalMaterial
          if (mat.bumpMap) mat.bumpMap.dispose()
          mat.dispose()
        }
      })
      glassMat.dispose()
      pmrem.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [shape])

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />
}
