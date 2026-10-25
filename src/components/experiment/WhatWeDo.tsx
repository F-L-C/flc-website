'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import type { About } from '@/lib/types'
import Reveal from './Reveal'

const FLUID_VERT = `attribute vec2 a_position;varying vec2 vUv;void main(){vUv=a_position*0.5+0.5;gl_Position=vec4(a_position,0,1);}`

const FLUID_FRAG = `
precision mediump float;
uniform float uTime;
uniform vec2 uMouse;
uniform float uActive;
varying vec2 vUv;

vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec2 mod289(vec2 x){return x-floor(x*(1./289.))*289.;}
vec3 permute(vec3 x){return mod289(((x*34.)+1.)*x);}
float snoise(vec2 v){
  const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
  vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);
  vec2 i1;i1=(x0.x>x0.y)?vec2(1,0):vec2(0,1);
  vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;
  i=mod289(i);vec3 p=permute(permute(i.y+vec3(0,i1.y,1))+i.x+vec3(0,i1.x,1));
  vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);
  m=m*m;m=m*m;
  vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-0.5;vec3 ox=floor(x+0.5);vec3 a0=x-ox;
  m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
  vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;
  return 130.*dot(m,g);
}

void main(){
  vec3 void_col=vec3(0.051,0.161,0.165);
  vec3 accent=vec3(0.09,0.388,0.416);
  float dist=length(vUv-uMouse);
  float wave=snoise(vUv*3.0+uTime*0.15)*0.5+0.5;
  float ink=smoothstep(0.5,0.0,dist)*uActive;
  vec3 c=mix(void_col,accent,ink*wave);
  c+=accent*snoise(vUv*6.0-uTime*0.1)*0.05;
  gl_FragColor=vec4(c,1.0);
}
`

function FluidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: 0.5, y: 0.5 })
  const activeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl')
    if (!gl) return

    const vs = gl.createShader(gl.VERTEX_SHADER)!
    gl.shaderSource(vs, FLUID_VERT)
    gl.compileShader(vs)

    const fs = gl.createShader(gl.FRAGMENT_SHADER)!
    gl.shaderSource(fs, FLUID_FRAG)
    gl.compileShader(fs)

    const prog = gl.createProgram()!
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'a_position')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(prog, 'uTime')
    const uMouse = gl.getUniformLocation(prog, 'uMouse')
    const uActive = gl.getUniformLocation(prog, 'uActive')

    let visible = true
    const obs = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.05 })
    obs.observe(canvas)

    let animId = 0
    const start = performance.now()
    let currentActive = 0

    const render = () => {
      animId = requestAnimationFrame(render)
      if (!visible) return
      const t = (performance.now() - start) / 1000
      currentActive += (activeRef.current - currentActive) * 0.05
      canvas.width = canvas.clientWidth * Math.min(devicePixelRatio, 2)
      canvas.height = canvas.clientHeight * Math.min(devicePixelRatio, 2)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform1f(uTime, t)
      gl.uniform2f(uMouse, mouseRef.current.x, 1 - mouseRef.current.y)
      gl.uniform1f(uActive, currentActive)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }
    render()

    return () => {
      cancelAnimationFrame(animId)
      obs.disconnect()
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return { canvasRef, mouseRef, activeRef }
}

export default function WhatWeDo({ about }: { about: About }) {
  const [activeItem, setActiveItem] = useState<number | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const { canvasRef, mouseRef, activeRef } = FluidCanvas()

  const onItemMove = useCallback((e: React.MouseEvent, i: number) => {
    if (!listRef.current) return
    const r = listRef.current.getBoundingClientRect()
    mouseRef.current = {
      x: (e.clientX - r.left) / r.width,
      y: (e.clientY - r.top) / r.height,
    }
    if (activeItem !== i) setActiveItem(i)
  }, [activeItem, mouseRef])

  const onLeave = useCallback(() => {
    setActiveItem(null)
    activeRef.current = 0
  }, [activeRef])

  useEffect(() => {
    activeRef.current = activeItem !== null ? 1 : 0
  }, [activeItem, activeRef])

  return (
    <section id="whatwedo" className="relative min-h-screen flex flex-col justify-center py-20 overflow-hidden" style={{ background: 'var(--t-bg)' }}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.6 }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-6" style={{ color: 'var(--t-muted-fg)' }}>What we do</p>
        </Reveal>

        <div
          ref={listRef}
          className="mt-8"
          onMouseLeave={onLeave}
        >
          {about.whatWeDo.map((item, i) => (
            <div
              key={item.title}
              onMouseMove={(e) => onItemMove(e, i)}
              className="group py-8 md:py-12 cursor-pointer transition-all duration-300"
              style={{ borderBottom: '1px solid var(--t-border)' }}
            >
              <div className="flex items-start justify-between gap-8">
                <div className="flex-1">
                  <h3
                    className="font-heading font-bold leading-[1.05] transition-all duration-300"
                    style={{
                      fontSize: 'clamp(2rem, 5vw, 4.5rem)',
                      letterSpacing: '-0.02em',
                      color: activeItem === i ? 'var(--t-fg)' : 'var(--t-muted-fg)',
                      transform: activeItem === i ? 'translateX(16px)' : 'none',
                    }}
                  >
                    {item.title}
                  </h3>
                </div>
                <span
                  className="font-body text-[11px] uppercase tracking-[0.25em] mt-4 flex-shrink-0 transition-opacity duration-300"
                  style={{
                    color: 'var(--color-primary)',
                    opacity: activeItem === i ? 1 : 0,
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <div
                className="overflow-hidden transition-all duration-500"
                style={{
                  maxHeight: activeItem === i ? '200px' : '0',
                  opacity: activeItem === i ? 1 : 0,
                }}
              >
                <p
                  className="font-body text-[15px] leading-[1.9] mt-4 max-w-lg"
                  style={{ color: 'var(--t-muted-fg)', paddingLeft: '16px' }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
