'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { MONUMENTS, COLORS } from './monuments'

export interface HoverInfo {
  name: string
  iso: string | null
  x: number   // viewport-relative pointer x
  y: number   // viewport-relative pointer y
}

interface Props {
  onHover: (info: HoverInfo | null) => void
  onClick: (iso: string, name: string) => void
}

type WorldCountry = { n: string; c: string | null; b: [number, number, number, number]; r: [number, number][][] }

const R = 2.5

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

function vec3ToLatLon(v: THREE.Vector3): [number, number] {
  const n = v.clone().normalize()
  const lat = Math.asin(Math.max(-1, Math.min(1, n.y))) * 180 / Math.PI
  let lon = Math.atan2(n.z, -n.x) * 180 / Math.PI - 180
  while (lon < -180) lon += 360
  while (lon >  180) lon -= 360
  return [lat, lon]
}

function buildGraticule(radius: number): THREE.BufferGeometry {
  const pts: number[] = []
  const seg = 64
  for (let lat = -80; lat <= 80; lat += 20) {
    for (let i = 0; i < seg; i++) {
      const a = latLonToVec3(lat, -180 + (360 / seg) * i, radius)
      const b = latLonToVec3(lat, -180 + (360 / seg) * (i + 1), radius)
      pts.push(a.x, a.y, a.z, b.x, b.y, b.z)
    }
  }
  for (let lon = -180; lon < 180; lon += 30) {
    for (let i = 0; i < seg; i++) {
      const a = latLonToVec3(-90 + (180 / seg) * i, lon, radius)
      const b = latLonToVec3(-90 + (180 / seg) * (i + 1), lon, radius)
      pts.push(a.x, a.y, a.z, b.x, b.y, b.z)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
  return g
}

function ringsToSegments(rings: [number, number][][], radius: number, out: number[]) {
  for (const ring of rings) {
    for (let i = 0; i < ring.length - 1; i++) {
      const a = latLonToVec3(ring[i][1], ring[i][0], radius)
      const b = latLonToVec3(ring[i + 1][1], ring[i + 1][0], radius)
      out.push(a.x, a.y, a.z, b.x, b.y, b.z)
    }
  }
}

// Ray-casting point-in-polygon with XOR across rings (handles holes).
function pointInRings(lon: number, lat: number, rings: [number, number][][]): boolean {
  let inside = false
  for (const ring of rings) {
    let r = false
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1]
      const xj = ring[j][0], yj = ring[j][1]
      const intersect = (yi > lat) !== (yj > lat) &&
        lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi
      if (intersect) r = !r
    }
    if (r) inside = !inside
  }
  return inside
}

// FLC-known countries get click-through to /languages/[slug].
const FLC_BY_ISO = new Set(['ES', 'FR', 'JP', 'DE', 'IT'])

export default function Globe({ onHover, onClick }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const hoverRef = useRef(onHover); hoverRef.current = onHover
  const clickRef = useRef(onClick); clickRef.current = onClick

  useEffect(() => {
    if (!mountRef.current) return
    const mount: HTMLDivElement = mountRef.current

    // Wait for the container to have a non-zero size before initializing. This
    // avoids a race during hydration where the mount is measured as 0×0, the
    // effect bails out, and Globe never renders. ResizeObserver fires once
    // immediately with the current size, then on every change.
    let initialized = false
    let cleanup: (() => void) | null = null

    const ro = new ResizeObserver(() => {
      const W = mount.clientWidth, H = mount.clientHeight
      if (initialized || W === 0 || H === 0) return
      initialized = true
      cleanup = startGlobe(W, H)
    })
    ro.observe(mount)

    return () => { ro.disconnect(); cleanup?.() }

    function startGlobe(W: number, H: number): () => void {

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let alive = true

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100)
    // Pull back so the sphere sits comfortably inside the canvas, with
    // breathing room between the globe and the surrounding UI.
    camera.position.set(0, 0, 8.5)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // Lighting that reads well against both dark + light pages.
    scene.add(new THREE.AmbientLight(0xD9E8E5, 0.55))
    const key = new THREE.DirectionalLight(0xF5F3ED, 0.9)
    key.position.set(5, 4, 6); scene.add(key)
    const rim = new THREE.PointLight(0x17636A, 2.2, 25)
    rim.position.set(-4, -2, 4); scene.add(rim)

    const group = new THREE.Group()
    scene.add(group)

    // Theme-aware palette — on a dark page the sphere is ivory with teal
    // borders; on a light page the sphere flips to deep teal.
    const readTheme = (): 'light' | 'dark' => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark')
    const palette = (t: 'light' | 'dark') => t === 'dark'
      ? { sphere: 0xF5F3ED, grat: 0x17636A, border: 0x17636A, highlight: 0x0D292A, baseOpacity: 0.55 }
      : { sphere: 0x17636A, grat: 0xF5F3ED, border: 0xF5F3ED, highlight: 0xF5F3ED, baseOpacity: 0.6 }
    let theme = readTheme()
    let p = palette(theme)

    // Globe sphere (opaque, so monuments on the far side are hidden)
    const sphereGeo = new THREE.SphereGeometry(R, 64, 64)
    const sphereMat = new THREE.MeshStandardMaterial({
      color: p.sphere, roughness: 0.6, metalness: 0.05,
      emissive: p.sphere, emissiveIntensity: 0.15,
    })
    const sphere = new THREE.Mesh(sphereGeo, sphereMat)
    group.add(sphere)

    // Graticule
    const gratGeo = buildGraticule(R * 1.001)
    const gratMat = new THREE.LineBasicMaterial({ color: p.grat, transparent: true, opacity: 0.18 })
    group.add(new THREE.LineSegments(gratGeo, gratMat))

    // Materials we need to re-tint when the theme flips
    let baseLineMat: THREE.LineBasicMaterial | null = null
    const highlightMats: THREE.LineBasicMaterial[] = []

    function applyTheme() {
      sphereMat.color.set(p.sphere); sphereMat.emissive.set(p.sphere)
      gratMat.color.set(p.grat)
      if (baseLineMat) { baseLineMat.color.set(p.border); baseLineMat.opacity = p.baseOpacity }
      highlightMats.forEach(m => m.color.set(p.highlight))
      // Monuments must contrast with the sphere, so they take the opposite tone.
      monumentMeshes.forEach(mg => {
        const mats = (mg.userData as { mats: THREE.MeshStandardMaterial[] }).mats
        mats.forEach(mat => mat.color.set(p.highlight))
      })
    }

    const themeObs = new MutationObserver(() => {
      const next = readTheme()
      if (next === theme) return
      theme = next; p = palette(theme); applyTheme()
    })
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    // Disposables accumulated during async world build
    const disposables: { geometry: THREE.BufferGeometry; material: THREE.Material }[] = []
    const highlightLines = new Map<string, THREE.LineSegments>()
    let world: WorldCountry[] = []

    fetch('/geo/world-110m.json')
      .then(r => r.json())
      .then((data: WorldCountry[]) => {
        if (!alive) return
        world = data

        // All boundaries merged into one faint line mesh.
        const base: number[] = []
        for (const country of data) ringsToSegments(country.r, R * 1.003, base)
        const baseGeo = new THREE.BufferGeometry()
        baseGeo.setAttribute('position', new THREE.Float32BufferAttribute(base, 3))
        const baseMat = new THREE.LineBasicMaterial({ color: p.border, transparent: true, opacity: p.baseOpacity })
        group.add(new THREE.LineSegments(baseGeo, baseMat))
        disposables.push({ geometry: baseGeo, material: baseMat })
        baseLineMat = baseMat

        // Per-country hidden highlight line (shown on hover).
        for (const country of data) {
          const key = country.c || country.n
          const seg: number[] = []
          ringsToSegments(country.r, R * 1.006, seg)
          const geo = new THREE.BufferGeometry()
          geo.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3))
          const hiMat = new THREE.LineBasicMaterial({ color: p.highlight, transparent: true, opacity: 0.95 })
          const hi = new THREE.LineSegments(geo, hiMat)
          hi.visible = false
          group.add(hi)
          disposables.push({ geometry: geo, material: hiMat })
          highlightLines.set(key, hi)
          highlightMats.push(hiMat)
        }
      })
      .catch(() => {})

    // Anchor monuments to coordinates and orient their Y-axis along the surface normal.
    const monumentMeshes: THREE.Group[] = []
    const yAxis = new THREE.Vector3(0, 1, 0)
    MONUMENTS.forEach(m => {
      const g = m.build()
      const pos = latLonToVec3(m.lat, m.lon, R * 1.004)
      g.position.copy(pos)
      g.quaternion.setFromUnitVectors(yAxis, pos.clone().normalize())
      group.add(g)
      monumentMeshes.push(g)
      // Collect each monument's materials for hover emissive glow.
      ;(g.userData as { mats: THREE.MeshStandardMaterial[] }).mats = []
      g.traverse(obj => {
        const mesh = obj as THREE.Mesh
        if ((mesh.material as THREE.MeshStandardMaterial)?.isMaterial) {
          (g.userData as { mats: THREE.MeshStandardMaterial[] }).mats.push(mesh.material as THREE.MeshStandardMaterial)
        }
      })
    })

    // Initial paint: monuments + any late-loading pieces will pick up current theme.
    applyTheme()

    function setMonumentGlow(active: boolean) {
      monumentMeshes.forEach(mg => {
        const mats = (mg.userData as { mats: THREE.MeshStandardMaterial[] }).mats
        mats.forEach(mat => {
          mat.emissive = new THREE.Color(active ? COLORS.TEAL : 0x000000)
          mat.emissiveIntensity = active ? 0.4 : 0
        })
      })
    }

    // Interaction
    let hovIso: string | null = null
    let hovName: string | null = null
    let isDragging = false
    let dragStartX = 0, dragStartY = 0
    let rotY = -0.3, rotX = 0
    const raycaster = new THREE.Raycaster()
    const ptr = new THREE.Vector2()
    const invMatrix = new THREE.Matrix4()
    const localHit = new THREE.Vector3()

    function hitTest(clientX: number, clientY: number): { name: string; iso: string | null } | null {
      const r = mount.getBoundingClientRect()
      ptr.set(((clientX - r.left) / r.width - 0.5) * 2, -((clientY - r.top) / r.height - 0.5) * 2)
      raycaster.setFromCamera(ptr, camera)
      const hits = raycaster.intersectObject(sphere)
      if (hits.length === 0) return null

      // Convert world-space hit into globe-local space, then to lat/lon.
      group.updateMatrixWorld()
      invMatrix.copy(group.matrixWorld).invert()
      localHit.copy(hits[0].point).applyMatrix4(invMatrix)
      const [lat, lon] = vec3ToLatLon(localHit)

      // Fast bounding-box reject, then full point-in-polygon.
      for (const country of world) {
        const [minX, minY, maxX, maxY] = country.b
        if (lon < minX || lon > maxX || lat < minY || lat > maxY) continue
        if (pointInRings(lon, lat, country.r)) return { name: country.n, iso: country.c }
      }
      return null
    }

    function setHighlight(key: string | null) {
      highlightLines.forEach((line, k) => { line.visible = k === key })
    }

    const onMove = (e: MouseEvent) => {
      if (isDragging) {
        rotY += (e.clientX - dragStartX) * 0.005
        rotX += (e.clientY - dragStartY) * 0.003
        rotX = Math.max(-0.8, Math.min(0.8, rotX))
        dragStartX = e.clientX; dragStartY = e.clientY
        return
      }
      const hit = hitTest(e.clientX, e.clientY)
      const key = hit ? (hit.iso || hit.name) : null
      const iso = hit?.iso || null
      const name = hit?.name || null

      if (key !== hovIso || name !== hovName) {
        hovIso = iso
        hovName = name
        setHighlight(key)
        setMonumentGlow(!!hit)
        mount.style.cursor = hit ? (iso && FLC_BY_ISO.has(iso) ? 'pointer' : 'grab') : 'grab'
      }
      if (hit) {
        hoverRef.current({ name: hit.name, iso: hit.iso, x: e.clientX, y: e.clientY })
      } else {
        hoverRef.current(null)
      }
    }

    const onDown = (e: MouseEvent) => { isDragging = true; dragStartX = e.clientX; dragStartY = e.clientY; mount.style.cursor = 'grabbing' }
    const onUp = (e: MouseEvent) => {
      if (!isDragging) return
      const dx = Math.abs(e.clientX - dragStartX), dy = Math.abs(e.clientY - dragStartY)
      isDragging = false
      // Treat as a click if the pointer barely moved.
      if (dx < 4 && dy < 4) {
        const hit = hitTest(e.clientX, e.clientY)
        if (hit && hit.iso && FLC_BY_ISO.has(hit.iso)) clickRef.current(hit.iso, hit.name)
      }
      mount.style.cursor = hovIso && FLC_BY_ISO.has(hovIso) ? 'pointer' : 'grab'
    }
    const onLeave = () => {
      isDragging = false
      if (hovIso || hovName) { hovIso = null; hovName = null; setHighlight(null); setMonumentGlow(false); hoverRef.current(null) }
      mount.style.cursor = 'default'
    }

    mount.addEventListener('mousemove', onMove)
    mount.addEventListener('mousedown', onDown)
    mount.addEventListener('mouseup', onUp)
    mount.addEventListener('mouseleave', onLeave)

    let visible = true
    const obs = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.05 })
    obs.observe(mount)

    // Use a plain performance.now() delta — THREE.Clock is deprecated; THREE.Timer
    // needs an .update() tick and isn't worth the overhead for a single uniform.
    let lastT = performance.now()
    let animId = 0
    const animate = () => {
      animId = requestAnimationFrame(animate)
      if (!visible) return
      const now = performance.now()
      const d = (now - lastT) / 1000
      lastT = now
      if (!reduced && !isDragging && hovIso === null) rotY += 0.06 * d
      group.rotation.y = rotY
      group.rotation.x = rotX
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
      alive = false
      cancelAnimationFrame(animId)
      obs.disconnect()
      themeObs.disconnect()
      mount.removeEventListener('mousemove', onMove)
      mount.removeEventListener('mousedown', onDown)
      mount.removeEventListener('mouseup', onUp)
      mount.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', onResize)
      sphereGeo.dispose(); sphereMat.dispose()
      gratGeo.dispose(); gratMat.dispose()
      disposables.forEach(d => { d.geometry.dispose(); d.material.dispose() })
      monumentMeshes.forEach(mg => mg.traverse(obj => {
        const mesh = obj as THREE.Mesh
        if ((mesh as THREE.Mesh).geometry) (mesh.geometry as THREE.BufferGeometry).dispose()
        if ((mesh.material as THREE.Material)?.dispose) (mesh.material as THREE.Material).dispose()
      }))
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
    } // end startGlobe
  }, [])

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
}
