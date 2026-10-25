import * as THREE from 'three'

// Iconic world monuments as stylized monochromatic 3D models.
// Rendered in brand colors with frosted-matte materials, so they read as
// architectural models anchored to geographic coordinates — not textures.

export interface MonumentDef {
  id: string
  name: string
  lat: number
  lon: number
  build: () => THREE.Group
}

const IVORY = 0xF5F3ED
const PALE  = 0xD9E8E5
const TEAL  = 0x17636A
const DEEP  = 0x0D292A

function mat(color: number, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.45,
    metalness: 0.08,
    transparent: true,
    opacity: 0.92,
    ...opts,
  })
}

/** Eiffel-style lattice: tapered square frame with a mast on top. */
function eiffel(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(IVORY)
  // Lower frustum
  const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.11, 0.12, 4, 1, true), skin)
  lower.position.y = 0.06
  g.add(lower)
  // Mid shaft
  const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.045, 0.11, 4, 1, true), skin)
  mid.position.y = 0.175
  g.add(mid)
  // Spire
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08, 4), skin)
  spire.position.y = 0.27
  g.add(spire)
  return g
}

/** Tokyo Tower: red-hinted tapered frame, slightly stockier. */
function tokyoTower(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(PALE)
  const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.1, 0.14, 4, 1, true), skin)
  lower.position.y = 0.07; g.add(lower)
  const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.08, 4, 1, true), skin)
  mid.position.y = 0.18; g.add(mid)
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.07, 4), skin)
  spire.position.y = 0.26; g.add(spire)
  return g
}

/** Colosseum: short elliptical ring, two tiers. */
function colosseum(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(IVORY)
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 24, 1, true), skin)
  outer.position.y = 0.04; g.add(outer)
  const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 24, 1, true), skin)
  upper.position.y = 0.1; g.add(upper)
  return g
}

/** Brandenburg Gate: colonnade with a flat architrave. */
function brandenburg(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(IVORY)
  // Columns (6 small cylinders)
  for (let i = 0; i < 6; i++) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 8), skin)
    col.position.set(-0.09 + i * 0.036, 0.07, 0)
    g.add(col)
  }
  // Top beam
  const beam = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.05), skin)
  beam.position.y = 0.16; g.add(beam)
  // Quadriga suggestion (small block)
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.04), skin)
  top.position.y = 0.195; g.add(top)
  return g
}

/** Taj Mahal: central dome, four minarets, square plinth. */
function tajMahal(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(IVORY)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.18), skin)
  plinth.position.y = 0.02; g.add(plinth)
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.11), skin)
  base.position.y = 0.08; g.add(base)
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2), skin)
  dome.position.y = 0.12; g.add(dome)
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.008, 0.04, 8), skin)
  spire.position.y = 0.19; g.add(spire)
  // Minarets
  const minPos: [number, number][] = [[0.095, 0.095], [-0.095, 0.095], [0.095, -0.095], [-0.095, -0.095]]
  for (const [x, z] of minPos) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 8), skin)
    m.position.set(x, 0.09, z); g.add(m)
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.02, 8), skin)
    cap.position.set(x, 0.17, z); g.add(cap)
  }
  return g
}

/** Chichen Itza: stepped Mesoamerican pyramid. */
function chichen(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(IVORY)
  const steps = 5
  for (let i = 0; i < steps; i++) {
    const w = 0.18 - i * 0.028
    const h = 0.028
    const step = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), skin)
    step.position.y = h / 2 + i * h
    g.add(step)
  }
  const temple = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.05), skin)
  temple.position.y = steps * 0.028 + 0.02
  g.add(temple)
  return g
}

/** Great Pyramid: simple square pyramid. */
function pyramid(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(IVORY)
  const geom = new THREE.ConeGeometry(0.12, 0.14, 4)
  const p = new THREE.Mesh(geom, skin)
  p.rotation.y = Math.PI / 4
  p.position.y = 0.07
  g.add(p)
  return g
}

/** Big Ben: tall clock tower. */
function bigBen(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(IVORY)
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.05), skin)
  base.position.y = 0.11; g.add(base)
  const clockBand = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.025, 0.062), mat(PALE))
  clockBand.position.y = 0.2; g.add(clockBand)
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.06, 4), skin)
  spire.position.y = 0.26; g.add(spire)
  return g
}

/** Sydney Opera House: a cluster of shell slices. */
function sydney(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(IVORY)
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.015, 0.1), skin)
  base.position.y = 0.0075; g.add(base)
  // 5 shell halves
  for (let i = 0; i < 5; i++) {
    const r = 0.045 + i * 0.004
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(r, 14, 10, 0, Math.PI, 0, Math.PI / 2),
      skin,
    )
    shell.rotation.x = -Math.PI / 2
    shell.rotation.z = Math.PI / 2
    shell.position.set(-0.08 + i * 0.038, 0.015, 0)
    g.add(shell)
  }
  return g
}

/** Christ the Redeemer: figure with cross-shaped arms. */
function christ(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(IVORY)
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.05, 12), skin)
  plinth.position.y = 0.025; g.add(plinth)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.14, 8), skin)
  body.position.y = 0.12; g.add(body)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.015, 12, 10), skin)
  head.position.y = 0.2; g.add(head)
  const arms = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.012, 0.012), skin)
  arms.position.y = 0.15; g.add(arms)
  return g
}

/** Statue of Liberty: tapered figure with torch arm. */
function liberty(): THREE.Group {
  const g = new THREE.Group()
  const skin = mat(PALE)
  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.08, 0.07), mat(IVORY))
  pedestal.position.y = 0.04; g.add(pedestal)
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.14, 8, 1, true), skin)
  body.position.y = 0.15; g.add(body)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10), skin)
  head.position.y = 0.235; g.add(head)
  const torch = new THREE.Mesh(new THREE.ConeGeometry(0.01, 0.04, 8), skin)
  torch.position.set(0.025, 0.26, 0); torch.rotation.z = -Math.PI / 10; g.add(torch)
  return g
}

export const MONUMENTS: MonumentDef[] = [
  { id: 'eiffel',      name: 'Eiffel Tower',       lat: 48.86, lon: 2.29,    build: eiffel },
  { id: 'colosseum',   name: 'Colosseum',          lat: 41.89, lon: 12.49,   build: colosseum },
  { id: 'tokyo-tower', name: 'Tokyo Tower',        lat: 35.66, lon: 139.75,  build: tokyoTower },
  { id: 'brandenburg', name: 'Brandenburg Gate',   lat: 52.52, lon: 13.38,   build: brandenburg },
  { id: 'taj',         name: 'Taj Mahal',          lat: 27.17, lon: 78.04,   build: tajMahal },
  { id: 'chichen',     name: 'Chichen Itza',       lat: 20.68, lon: -88.57,  build: chichen },
  { id: 'bigben',      name: 'Big Ben',            lat: 51.50, lon: -0.12,   build: bigBen },
  { id: 'pyramids',    name: 'Great Pyramid',      lat: 29.98, lon: 31.13,   build: pyramid },
  { id: 'sydney',      name: 'Sydney Opera House', lat: -33.86, lon: 151.21, build: sydney },
  { id: 'christ',      name: 'Christ the Redeemer',lat: -22.95, lon: -43.21, build: christ },
  { id: 'liberty',     name: 'Statue of Liberty',  lat: 40.69, lon: -74.04,  build: liberty },
]

// Hoverable brand colors shared with the globe.
export const COLORS = { IVORY, PALE, TEAL, DEEP }
