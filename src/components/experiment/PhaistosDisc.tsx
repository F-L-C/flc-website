'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// A 3D rendering of the Minoan Phaistos Disc: a highly polished obsidian
// stone with a continuous spiral of etched glyphs. Hyper-polished finish via
// MeshPhysicalMaterial clearcoat; a strong close-surface PointLight casts the
// architectural sweep across the glyphs as OrbitControls auto-rotates.

/** Procedural bump map: Archimedean spiral of mysterious glyphs on a canvas. */
function makeGlyphTexture(size = 1024): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = size; canvas.height = size
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, size, size)

  const cx = size / 2, cy = size / 2
  const rOuter = size * 0.46
  const rInner = size * 0.08

  // Lip rings
  ctx.strokeStyle = '#505050'; ctx.lineWidth = 3
  ctx.beginPath(); ctx.arc(cx, cy, rOuter + 6, 0, Math.PI * 2); ctx.stroke()
  ctx.beginPath(); ctx.arc(cx, cy, rOuter - 2, 0, Math.PI * 2); ctx.stroke()

  // Spiral groove — Archimedean, 5 turns from inner to outer radius.
  const b = (rOuter - rInner) / (Math.PI * 2 * 5)
  const totalTheta = (rOuter - rInner) / b
  ctx.strokeStyle = '#5c5c5c'; ctx.lineWidth = 2
  ctx.beginPath()
  for (let th = 0; th <= totalTheta; th += 0.02) {
    const r = rInner + b * th
    const x = cx + Math.cos(th) * r
    const y = cy + Math.sin(th) * r
    th === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
  }
  ctx.stroke()

  type GlyphFn = (size: number) => void
  const glyphs: GlyphFn[] = [
    s => { ctx.beginPath(); ctx.arc(0, 0, s * 0.5, 0, Math.PI * 2); ctx.stroke() },
    s => { ctx.beginPath(); ctx.moveTo(-s/2, -s/2); ctx.lineTo(s/2, s/2); ctx.moveTo(s/2, -s/2); ctx.lineTo(-s/2, s/2); ctx.stroke() },
    s => { ctx.beginPath(); ctx.moveTo(0, -s/2); ctx.lineTo(-s/2, s/2); ctx.lineTo(s/2, s/2); ctx.closePath(); ctx.stroke() },
    s => { ctx.beginPath(); ctx.moveTo(-s/2, 0); ctx.lineTo(s/2, 0); ctx.moveTo(0, -s/2); ctx.lineTo(0, s/2); ctx.stroke() },
    s => { ctx.beginPath(); ctx.moveTo(-s/2, -s/2); ctx.lineTo(s/2, -s/2); ctx.lineTo(0, s/2); ctx.closePath(); ctx.stroke() },
    s => { ctx.beginPath(); ctx.arc(0, 0, s * 0.5, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke() },
    s => { ctx.beginPath(); ctx.rect(-s/2, -s/2, s, s); ctx.stroke() },
    s => { ctx.beginPath(); ctx.moveTo(-s/2, 0); ctx.lineTo(0, -s/2); ctx.lineTo(s/2, 0); ctx.lineTo(0, s/2); ctx.closePath(); ctx.stroke() },
    s => { ctx.beginPath(); ctx.moveTo(-s/2, -s/3); ctx.quadraticCurveTo(0, s/2, s/2, -s/3); ctx.stroke() },
    s => { ctx.beginPath(); ctx.arc(-s/4, 0, s/4, 0, Math.PI*2); ctx.moveTo(s/2, 0); ctx.arc(s/4, 0, s/4, 0, Math.PI*2); ctx.stroke() },
  ]

  ctx.strokeStyle = '#1e1e1e'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'
  const stepArc = 34
  let distanceAccum = 0, placed = 0
  for (let th = 0.4; th <= totalTheta - 0.6; th += 0.015) {
    const r = rInner + b * th
    const dr = b * 0.015
    const ds = Math.sqrt(dr * dr + (r * 0.015) * (r * 0.015))
    distanceAccum += ds
    if (distanceAccum < stepArc) continue
    distanceAccum = 0
    const x = cx + Math.cos(th) * r
    const y = cy + Math.sin(th) * r
    const glyphSize = Math.max(10, Math.min(26, r * 0.09))
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(th + Math.PI / 2)
    glyphs[placed % glyphs.length](glyphSize)
    ctx.restore()
    placed++
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping
  tex.anisotropy = 8
  return tex
}

export default function PhaistosDisc() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return
    const mount: HTMLDivElement = mountRef.current
    const W = mount.clientWidth, H = mount.clientHeight
    if (W === 0 || H === 0) return

    const scene = new THREE.Scene()
    // 32° FOV + a shallower view angle so the disc reads clearly as a tilted
    // circle (reference-like) instead of a thin ellipse near edge-on.
    const camera = new THREE.PerspectiveCamera(32, W / H, 0.1, 50)
    camera.position.set(0, 2.9, 4.1)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    mount.appendChild(renderer.domElement)

    // Studio reflection environment so clearcoat has something to reflect —
    // this is what gives the obsidian its sheen in the reference image.
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

    // Soft ambient floor + two close-surface lights at grazing angles. The
    // short-range PointLights create the sharp, sweeping specular highlights
    // across the glyphs that match the reference image.
    scene.add(new THREE.AmbientLight(0xF5F3ED, 0.65))
    const key = new THREE.PointLight(0xF5F3ED, 42, 6, 1.4)
    key.position.set(-1.1, 1.6, 1.4)
    scene.add(key)
    const kick = new THREE.PointLight(0xD9E8E5, 18, 5, 1.6)
    kick.position.set(1.5, -0.3, 1.2)
    scene.add(kick)
    const fill = new THREE.DirectionalLight(0x17636A, 0.5)
    fill.position.set(3, -2, 1); scene.add(fill)

    // Disc geometry: thin cylinder sized so edges never clip the camera frame.
    const DISC_R = 1.3
    const geo = new THREE.CylinderGeometry(DISC_R, DISC_R, 0.14, 128, 1, false)
    const bumpMap = makeGlyphTexture(1024)

    const mat = new THREE.MeshPhysicalMaterial({
      color: 0x0a191a,            // deep obsidian
      roughness: 0.1,
      metalness: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      bumpMap,
      bumpScale: 0.14,            // deep enough that glyphs catch grazing light
    })
    const disc = new THREE.Mesh(geo, mat)
    // Default face-up orientation; OrbitControls at polar ~45° gives the
    // tilted-circle look. Pre-tilting the mesh too made it look edge-on.
    scene.add(disc)

    // OrbitControls: autoRotate on, no zoom (wheel passes through to scroll),
    // no pan. Touch disabled so mobile scroll isn't hijacked by one-finger drag.
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.set(0, 0, 0)
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.enableZoom = false
    controls.enablePan = false
    controls.autoRotate = true
    controls.autoRotateSpeed = 1.4
    // Lock the vertical tilt so the user can only spin the disc on its axis —
    // the view always reads as a nicely-angled tilted circle, never edge-on.
    controls.minPolarAngle = Math.PI * 0.3
    controls.maxPolarAngle = Math.PI * 0.42
    if ('ontouchstart' in window) controls.enabled = false

    let visible = true
    const obs = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.05 })
    obs.observe(mount)

    let animId = 0
    const animate = () => {
      animId = requestAnimationFrame(animate)
      if (!visible) return
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    // Keep the camera's aspect in sync with the container so the disc never
    // gets stretched into a clipped oval.
    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight
      if (w === 0 || h === 0) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(mount)
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      obs.disconnect()
      ro.disconnect()
      window.removeEventListener('resize', onResize)
      controls.dispose()
      geo.dispose(); mat.dispose(); bumpMap.dispose()
      pmrem.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />
}
