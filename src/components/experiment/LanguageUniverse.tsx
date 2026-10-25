'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Props {
  onHover: (id: string | null) => void
  onClick: (id: string) => void
}

const VERT = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uTarget;
uniform float uTargetStr;

varying vec3 vNormal;
varying float vDisp;
varying vec3 vWorldPos;

vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 perm(vec4 x){return mod289(((x*34.)+1.)*x);}
float noise(vec3 p){
  vec3 a=floor(p);vec3 d=p-a;d=d*d*(3.-2.*d);
  vec4 b=a.xxyy+vec4(0,1,0,1);
  vec4 k1=perm(b.xyxy);vec4 k2=perm(k1.xyxy+b.zzww);
  vec4 c=k2+a.zzzz;vec4 k3=perm(c);vec4 k4=perm(c+1.);
  vec4 o1=fract(k3*(1./41.));vec4 o2=fract(k4*(1./41.));
  vec4 o3=o2*d.z+o1*(1.-d.z);vec2 o4=o3.yw*d.x+o3.xz*(1.-d.x);
  return o4.y*d.y+o4.x*(1.-d.y);
}

void main(){
  float n=noise(normal*2.0+uTime*0.25)*0.6-0.3;
  n+=noise(normal*4.0-uTime*0.18)*0.25-0.125;
  float mouseInf=max(0.,dot(normalize(position),vec3(uMouse,0.3)));
  n+=mouseInf*0.06;
  if(uTargetStr>0.01){
    float d=length(normalize(position)-normalize(uTarget));
    n+=exp(-d*2.5)*uTargetStr*0.35;
  }
  vec3 np=position+normal*n;
  vNormal=normalize(normalMatrix*normal);
  vDisp=n;
  vWorldPos=(modelMatrix*vec4(np,1.0)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(np,1.0);
}
`

const FRAG = /* glsl */ `
varying vec3 vNormal;
varying float vDisp;
varying vec3 vWorldPos;

void main(){
  vec3 vd=normalize(cameraPosition-vWorldPos);
  float f=pow(1.-max(dot(vNormal,vd),0.),2.5);
  vec3 deep=vec3(0.051,0.161,0.165);
  vec3 teal=vec3(0.09,0.388,0.416);
  vec3 pale=vec3(0.851,0.91,0.898);
  vec3 c=mix(deep,teal,clamp(vDisp*1.5+0.5,0.,1.));
  c=mix(c,pale,f*0.6);
  c+=pale*max(vDisp-0.05,0.)*0.4;
  gl_FragColor=vec4(c,0.9+f*0.1);
}
`

const NODES: { id: string; pos: [number, number, number] }[] = [
  { id: 'spanish', pos: [3.5, 1.0, 0] },
  { id: 'french', pos: [1.1, 0.5, 3.3] },
  { id: 'japanese', pos: [-2.8, -0.3, 2.1] },
  { id: 'german', pos: [-2.8, -0.8, -2.1] },
  { id: 'italian', pos: [1.1, 0.2, -3.3] },
]

export default function LanguageUniverse({ onHover, onClick }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const hoverRef = useRef(onHover)
  const clickRef = useRef(onClick)
  hoverRef.current = onHover
  clickRef.current = onClick

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const W = mount.clientWidth, H = mount.clientHeight
    if (W === 0 || H === 0) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 80)
    camera.position.set(0, 0, 8)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    mount.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xD9E8E5, 0.3))
    const center = new THREE.PointLight(0x17636A, 5, 20)
    scene.add(center)
    const rim = new THREE.PointLight(0xD9E8E5, 1.5, 15)
    rim.position.set(-4, 3, 5)
    scene.add(rim)

    const group = new THREE.Group()
    scene.add(group)

    // Morphing sphere
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uTarget: { value: new THREE.Vector3() },
      uTargetStr: { value: 0 },
    }
    const sphereGeo = new THREE.IcosahedronGeometry(2, 40)
    const sphereMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
    })
    const sphere = new THREE.Mesh(sphereGeo, sphereMat)
    group.add(sphere)

    // Outer glow
    const glowGeo = new THREE.IcosahedronGeometry(2.4, 20)
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x17636A,
      transparent: true,
      opacity: 0.06,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    })
    group.add(new THREE.Mesh(glowGeo, glowMat))

    // Language node markers
    type NState = { ring: THREE.Mesh; hit: THREE.Mesh; id: string; pos: THREE.Vector3 }
    const ns: NState[] = []
    const hitMeshes: THREE.Mesh[] = []
    const hitMap = new Map<THREE.Object3D, string>()

    NODES.forEach(({ id, pos }) => {
      const rGeo = new THREE.TorusGeometry(0.18, 0.025, 8, 24)
      const rMat = new THREE.MeshStandardMaterial({
        color: 0xD9E8E5,
        emissive: 0x17636A,
        emissiveIntensity: 0.3,
        roughness: 0.4,
        metalness: 0.5,
        transparent: true,
        opacity: 0.6,
      })
      const ring = new THREE.Mesh(rGeo, rMat)
      ring.position.set(...pos)
      ring.lookAt(0, 0, 0)
      group.add(ring)

      const hGeo = new THREE.SphereGeometry(0.45)
      const hMat = new THREE.MeshBasicMaterial({ visible: false })
      const hit = new THREE.Mesh(hGeo, hMat)
      hit.position.set(...pos)
      group.add(hit)
      hitMeshes.push(hit)
      hitMap.set(hit, id)

      // Connection line
      const lg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(...pos)])
      const lm = new THREE.LineBasicMaterial({ color: 0x17636A, transparent: true, opacity: 0.06 })
      group.add(new THREE.Line(lg, lm))

      ns.push({ ring, hit, id, pos: new THREE.Vector3(...pos) })
    })

    // Particles
    const pGeo = new THREE.BufferGeometry()
    const pPos = new Float32Array(150 * 3)
    for (let i = 0; i < pPos.length; i += 3) {
      pPos[i] = (Math.random() - 0.5) * 18
      pPos[i + 1] = (Math.random() - 0.5) * 14
      pPos[i + 2] = (Math.random() - 0.5) * 10
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const pMat = new THREE.PointsMaterial({ color: 0xD9E8E5, size: 0.025, transparent: true, opacity: 0.25 })
    group.add(new THREE.Points(pGeo, pMat))

    // Interaction
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let hovId: string | null = null
    let scrollY = 0
    let targetStr = 0
    const targetPos = new THREE.Vector3()
    const raycaster = new THREE.Raycaster()
    const ptr = new THREE.Vector2()
    const tmpV = new THREE.Vector3()

    const onMove = (e: MouseEvent) => {
      const r = mount.getBoundingClientRect()
      mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2
      mouse.ty = -((e.clientY - r.top) / r.height - 0.5) * 2
      ptr.set(mouse.tx, mouse.ty)
      raycaster.setFromCamera(ptr, camera)
      const hits = raycaster.intersectObjects(hitMeshes)
      const nid = hits.length > 0 ? hitMap.get(hits[0].object) || null : null
      if (nid !== hovId) {
        hovId = nid
        hoverRef.current(hovId)
        mount.style.cursor = hovId ? 'pointer' : 'default'
        if (hovId) {
          const n = ns.find(n => n.id === hovId)
          if (n) targetPos.copy(n.pos)
        }
      }
    }
    const onLeave = () => { if (hovId) { hovId = null; hoverRef.current(null); mount.style.cursor = 'default' } }
    const onMountClick = () => { if (hovId) clickRef.current(hovId) }
    const onScroll = () => { scrollY = window.scrollY }

    mount.addEventListener('mousemove', onMove)
    mount.addEventListener('mouseleave', onLeave)
    mount.addEventListener('click', onMountClick)
    window.addEventListener('scroll', onScroll, { passive: true })

    const clock = new THREE.Clock()
    let animId = 0

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04

      uniforms.uTime.value = t
      uniforms.uMouse.value.set(mouse.x, mouse.y)

      targetStr += ((hovId ? 1 : 0) - targetStr) * 0.06
      uniforms.uTargetStr.value = targetStr
      uniforms.uTarget.value.lerp(targetPos, 0.08)

      if (!reduced) {
        group.rotation.y = mouse.x * 0.1
        group.rotation.x = -mouse.y * 0.06
        sphere.rotation.y = t * 0.05
      }

      const sp = Math.min(scrollY / (window.innerHeight * 0.7), 1)
      camera.position.z = 8 + sp * 5
      group.scale.setScalar(1 - sp * 0.2)

      ns.forEach((n, i) => {
        if (!reduced) {
          n.ring.rotation.z = t * 0.3 + i * 1.2
        }
        const active = hovId === n.id
        const any = hovId !== null
        const mat = n.ring.material as THREE.MeshStandardMaterial
        mat.emissiveIntensity += ((active ? 1.0 : 0.3) - mat.emissiveIntensity) * 0.1
        mat.opacity += ((active ? 1 : any ? 0.25 : 0.6) - mat.opacity) * 0.1
        const s = active ? 1.6 : 1
        tmpV.set(s, s, s)
        n.ring.scale.lerp(tmpV, 0.1)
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

    return () => {
      cancelAnimationFrame(animId)
      mount.removeEventListener('mousemove', onMove)
      mount.removeEventListener('mouseleave', onLeave)
      mount.removeEventListener('click', onMountClick)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      sphereGeo.dispose()
      sphereMat.dispose()
      glowGeo.dispose()
      glowMat.dispose()
      ns.forEach(n => {
        n.ring.geometry.dispose()
        ;(n.ring.material as THREE.Material).dispose()
        n.hit.geometry.dispose()
        ;(n.hit.material as THREE.Material).dispose()
      })
      pGeo.dispose()
      pMat.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
}
