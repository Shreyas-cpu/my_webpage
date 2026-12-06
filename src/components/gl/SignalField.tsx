import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import { prefersReducedMotion } from '../../lib/motion'

const vertex = /* glsl */ `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }
`

// Flowing "signal lines" that bend toward the cursor, with accent pulses travelling along them.
const fragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uIntro;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uMouseOn;
uniform vec3 uAccent;
uniform vec3 uData;
varying vec2 vUv;

const int LINES = 16;

float hash(float n) { return fract(sin(n) * 43758.5453123); }

void main() {
  vec2 p = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float t = uTime;
  vec3 col = vec3(0.0);

  for (int i = 0; i < LINES; i++) {
    float fi = float(i);
    float r = hash(fi + 1.7);
    float base = (fi / float(LINES - 1) - 0.5) * 1.25;
    float y = base
      + 0.07 * sin(p.x * (1.1 + r) + t * (0.18 + r * 0.12) + fi * 1.3)
      + 0.035 * sin(p.x * (2.7 + r * 2.0) - t * 0.22 + fi * 2.1);

    // Cursor gravity: nearby lines bend toward the pointer.
    float dx = p.x - m.x;
    float pull = exp(-dx * dx * 5.0) * exp(-abs(m.y - base) * 3.5) * uMouseOn;
    y = mix(y, m.y, pull * 0.55);

    float d = abs(p.y - y);
    float px1 = 1.0 / uRes.y;
    float core = smoothstep((1.4 + pull * 1.5) * px1, 0.0, d);
    float halo = exp(-d * (110.0 - pull * 60.0));

    // Pulses travelling left -> right (the "signal").
    float speed = 0.05 + r * 0.06;
    float px = fract(t * speed + r * 3.0) * 3.2 - 1.6;
    float tail = p.x - px;
    float pulse = exp(-tail * tail * 60.0) * smoothstep(0.012, -0.012, tail) + exp(-tail * tail * 900.0);
    pulse += exp(-pow(p.x - px, 2.0) * 3.0) * 0.15;

    // Intro: lines draw in from the left.
    float reveal = smoothstep(uIntro * 3.6 - 1.9, uIntro * 3.6 - 2.0, p.x);

    vec3 lineCol = mix(uData * 0.55, uAccent, pull * 0.9);
    col += lineCol * (core * 0.32 + halo * 0.05) * reveal;
    col += uAccent * (core * 1.3 + halo * 0.55) * pulse * reveal;
  }

  // Keep the left side (headline) calmer and fade the top/bottom edges.
  float mask = smoothstep(0.02, 0.75, vUv.x) * 0.75 + 0.25;
  mask *= smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
  col *= mask;

  col = min(col, vec3(1.0));
  // Premultiplied output: colour already scaled by its own coverage.
  gl_FragColor = vec4(col, max(max(col.r, col.g), col.b));
}
`

const hexToRgb = (hex: string): [number, number, number] => {
  const h = hex.trim().replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

const readColors = () => {
  const s = getComputedStyle(document.documentElement)
  return { accent: hexToRgb(s.getPropertyValue('--accent')), data: hexToRgb(s.getPropertyValue('--data')) }
}

/** WebGL hero background. Pauses offscreen, clamps DPR, renders a single still frame for reduced motion. */
export function SignalField({ className = '' }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const reduced = prefersReducedMotion()

    const renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 1.5), alpha: true, premultipliedAlpha: true, antialias: false })
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    el.appendChild(gl.canvas)
    gl.canvas.style.cssText = 'width:100%;height:100%;display:block'

    const colors = readColors()
    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uIntro: { value: reduced ? 1 : 0 },
        uRes: { value: [1, 1] },
        uMouse: { value: [0.75, 0.5] },
        uMouseOn: { value: 0 },
        uAccent: { value: colors.accent },
        uData: { value: colors.data },
      },
    })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })

    const resize = () => {
      const { width, height } = el.getBoundingClientRect()
      renderer.setSize(width, height)
      program.uniforms.uRes.value = [width, height]
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    // Pointer, eased toward target in the render loop.
    const target = { x: 0.75, y: 0.5, on: 0 }
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      target.x = (e.clientX - r.left) / r.width
      target.y = 1 - (e.clientY - r.top) / r.height
      target.on = e.clientY >= r.top && e.clientY <= r.bottom ? 1 : 0
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    // Re-read colours when the theme changes.
    const mo = new MutationObserver(() => {
      const c = readColors()
      program.uniforms.uAccent.value = c.accent
      program.uniforms.uData.value = c.data
      if (reduced) renderer.render({ scene: mesh })
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    let raf = 0
    let visible = true
    const start = performance.now()
    const mouse = program.uniforms.uMouse.value as number[]
    const loop = (now: number) => {
      const t = (now - start) / 1000
      program.uniforms.uTime.value = t
      program.uniforms.uIntro.value = Math.min(1, t / 2.2)
      mouse[0] += (target.x - mouse[0]) * 0.06
      mouse[1] += (target.y - mouse[1]) * 0.06
      program.uniforms.uMouseOn.value += (target.on - program.uniforms.uMouseOn.value) * 0.05
      renderer.render({ scene: mesh })
      raf = visible ? requestAnimationFrame(loop) : 0
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf && !reduced) raf = requestAnimationFrame(loop)
    })
    io.observe(el)

    if (reduced) {
      program.uniforms.uTime.value = 12
      renderer.render({ scene: mesh })
    } else raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      mo.disconnect()
      window.removeEventListener('pointermove', onMove)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      gl.canvas.remove()
    }
  }, [])

  return <div ref={host} aria-hidden className={className} />
}
