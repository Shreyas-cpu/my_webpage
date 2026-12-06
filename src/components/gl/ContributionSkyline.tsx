import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import type { ContributionDay } from '../../content/contributions'

/**
 * GitHub contributions drawn as one scene: seen from straight above it's the familiar
 * heat map; as `progress` goes 0 → 1 the camera swings to an angled view and every day
 * rises into a bar, in a wave from the oldest week to the newest. The parent drives
 * `progress` (we scrub it with scroll). Canvas 2D, no dependencies.
 */

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const easeInOut = (x: number) => {
  const t = clamp01(x)
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3)
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

type Cell = { date: string; count: number; level: number; week: number; day: number; h: number }
type RGB = [number, number, number]

export type SkylineStats = {
  total: number
  activeDays: number
  busiest: { count: number; date: string }
  longest: number
}

/** Lay the days out as weeks (columns) × weekdays (rows, Sunday on top). */
export function buildModel(days: ContributionDay[]) {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date))
  const startMs = Date.parse(sorted[0].date + 'T00:00:00Z')
  const lead = new Date(startMs).getUTCDay()
  const counts = sorted.map((d) => d.count)
  const nz = counts.filter((c) => c > 0).sort((a, b) => a - b)
  const busy = nz.length ? nz[Math.floor(0.95 * (nz.length - 1))] : 1
  const max = nz.length ? nz[nz.length - 1] : 1

  const cells: Cell[] = sorted.map((d, i) => {
    const slot = i + lead
    const level = d.count <= 0 ? 0 : 1 + Math.min(3, Math.floor((d.count / busy) * 4))
    const h = d.count > 0 ? 0.45 + Math.pow(d.count / max, 0.6) * 7 : 0.12
    return { date: d.date, count: d.count, level, week: Math.floor(slot / 7), day: slot % 7, h }
  })
  const weeks = cells[cells.length - 1].week + 1

  let run = 0
  let longest = 0
  let best = { count: 0, date: '' }
  for (const c of cells) {
    run = c.count > 0 ? run + 1 : 0
    longest = Math.max(longest, run)
    if (c.count > best.count) best = { count: c.count, date: c.date }
  }
  const stats: SkylineStats = { total: counts.reduce((a, b) => a + b, 0), activeDays: nz.length, busiest: best, longest }

  const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })
  const months: { week: number; label: string }[] = []
  let prev = -1
  for (const c of cells) {
    const m = +c.date.slice(5, 7)
    if (m !== prev && c.day <= 6) {
      if (!months.length || c.week - months[months.length - 1].week >= 3) months.push({ week: c.week, label: fmt.format(Date.parse(c.date)) })
      prev = m
    }
  }
  return { cells, weeks, stats, months }
}

const hexToRgb = (hex: string): RGB => {
  const h = hex.trim().replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const mix = (a: RGB, b: RGB, t: number): RGB => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]
const rgb = (c: RGB, k = 1) => `rgb(${Math.round(c[0] * k)},${Math.round(c[1] * k)},${Math.round(c[2] * k)})`

function readPalette() {
  const s = getComputedStyle(document.documentElement)
  const bg = hexToRgb(s.getPropertyValue('--bg'))
  const text = hexToRgb(s.getPropertyValue('--text'))
  const accent = hexToRgb(s.getPropertyValue('--accent'))
  const surface = hexToRgb(s.getPropertyValue('--surface'))
  const muted = hexToRgb(s.getPropertyValue('--muted'))
  return {
    levels: [mix(bg, text, 0.09), mix(surface, accent, 0.28), mix(surface, accent, 0.5), mix(surface, accent, 0.76), accent] as RGB[],
    text,
    muted,
  }
}

const YAW_3D = 0.5 // ~29°: long axis runs mostly across the screen
const ELEV_3D = (32 * Math.PI) / 180

type Props = {
  days: ContributionDay[]
  /** 0 = flat heat map, 1 = full skyline. Read every frame, so pass a ref for scroll-driven updates. */
  progressRef: MutableRefObject<number>
  className?: string
}

export function ContributionSkyline({ days, progressRef, className = '' }: Props) {
  const model = useMemo(() => buildModel(days), [days])
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const tip = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<Cell | null>(null)

  useEffect(() => {
    const host = stage.current
    const cv = canvas.current
    const tipEl = tip.current
    if (!host || !cv || !tipEl) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const { cells, weeks, months } = model
    const n = cells.length
    const polys = new Float32Array(n * 24)
    const faces = new Uint8Array(n)
    const order = cells.map((_, i) => i)
    const hover = new Float32Array(n)
    let pal = readPalette()
    let W = 0
    let H = 0
    let dpr = 1
    let hovered = -1
    let raf = 0
    let visible = true
    // Pointer-driven orbit offsets (only applied in proportion to the 3D amount).
    let yawOff = 0
    let elevOff = 0
    let yawGoal = 0
    let elevGoal = 0

    const resize = () => {
      W = host.clientWidth
      H = host.clientHeight
      dpr = Math.min(2, window.devicePixelRatio || 1)
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      cv.style.width = W + 'px'
      cv.style.height = H + 'px'
    }

    const draw = () => {
      const t = clamp01(progressRef.current)
      const e = easeInOut(t)
      yawOff += (yawGoal - yawOff) * 0.08
      elevOff += (elevGoal - elevOff) * 0.08
      const yaw = lerp(0, YAW_3D + yawOff, e)
      const elev = lerp(Math.PI / 2, ELEV_3D + elevOff, e)
      const cs = Math.cos(yaw)
      const sn = Math.sin(yaw)
      const se = Math.sin(elev)
      const ce = Math.cos(elev)
      const w = lerp(0.8, 0.88, e)
      const off = (1 - w) / 2

      // Bar heights rise in a wave: oldest week first.
      const z = (i: number) => {
        const c = cells[i]
        const delay = (weeks > 1 ? c.week / (weeks - 1) : 0) * 0.4 + (c.day / 6) * 0.05
        return easeOut((t - delay) / 0.55) * c.h + hover[i] * 0.6 * e
      }

      // Fit the projected bounds (full-height bars) into the stage.
      let minx = Infinity
      let maxx = -Infinity
      let miny = Infinity
      let maxy = -Infinity
      const add = (x: number, y: number, zz: number) => {
        const sx = x * cs - y * sn
        const sy = (x * sn + y * cs) * se - zz * ce
        if (sx < minx) minx = sx
        if (sx > maxx) maxx = sx
        if (sy < miny) miny = sy
        if (sy > maxy) maxy = sy
      }
      add(0, 0, 0)
      add(weeks, 0, 0)
      add(0, 7 + 1.2 * e, 0)
      add(weeks, 7 + 1.2 * e, 0)
      for (let i = 0; i < n; i++) add(cells[i].week + 0.5, cells[i].day + 0.5, cells[i].h * e)
      const padX = lerp(28, 16, e)
      const padTop = lerp(24, 12, e)
      const s = Math.min((W - padX * 2) / (maxx - minx), (H - padTop - 12) / (maxy - miny))
      const ox = (W - (maxx - minx) * s) / 2 - minx * s
      const oy = padTop + (H - padTop - 12 - (maxy - miny) * s) / 2 - miny * s
      const px = (x: number, y: number) => ox + (x * cs - y * sn) * s
      const py = (x: number, y: number, zz: number) => oy + ((x * sn + y * cs) * se - zz * ce) * s

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      order.sort((a, b) => (cells[a].week * sn + cells[a].day * cs) - (cells[b].week * sn + cells[b].day * cs))

      const radius = lerp(0.18, 0.03, e) * s
      for (let k = 0; k < n; k++) {
        const i = order[k]
        const c = cells[i]
        const x0 = c.week + off
        const y0 = c.day + off
        const x1 = x0 + w
        const y1 = y0 + w
        const zz = z(i)
        const o = i * 24
        polys[o] = px(x0, y0); polys[o + 1] = py(x0, y0, zz)
        polys[o + 2] = px(x1, y0); polys[o + 3] = py(x1, y0, zz)
        polys[o + 4] = px(x1, y1); polys[o + 5] = py(x1, y1, zz)
        polys[o + 6] = px(x0, y1); polys[o + 7] = py(x0, y1, zz)
        polys[o + 8] = px(x0, y1); polys[o + 9] = py(x0, y1, 0)
        polys[o + 10] = px(x1, y1); polys[o + 11] = py(x1, y1, 0)
        polys[o + 12] = polys[o + 4]; polys[o + 13] = polys[o + 5]
        polys[o + 14] = polys[o + 6]; polys[o + 15] = polys[o + 7]
        polys[o + 16] = px(x1, y0); polys[o + 17] = py(x1, y0, 0)
        polys[o + 18] = polys[o + 10]; polys[o + 19] = polys[o + 11]
        polys[o + 20] = polys[o + 4]; polys[o + 21] = polys[o + 5]
        polys[o + 22] = polys[o + 2]; polys[o + 23] = polys[o + 3]

        const tall = zz * ce * s
        faces[i] = (tall > 0.4 ? 1 : 0) | (tall > 0.4 && sn * s > 0.3 ? 2 : 0)
        let col = pal.levels[c.level]
        if (hover[i] > 0.01) col = mix(col, pal.text, 0.35 * hover[i])

        if (faces[i] & 1) {
          ctx.beginPath()
          quad(ctx, polys, o + 8, 0)
          ctx.fillStyle = rgb(col, 0.8)
          ctx.fill()
        }
        if (faces[i] & 2) {
          ctx.beginPath()
          quad(ctx, polys, o + 16, 0)
          ctx.fillStyle = rgb(col, 0.62)
          ctx.fill()
        }
        ctx.beginPath()
        quad(ctx, polys, o, radius)
        ctx.fillStyle = rgb(col)
        ctx.fill()
        if (c.level === 4 && e > 0.5) {
          ctx.shadowColor = rgb(pal.levels[4])
          ctx.shadowBlur = 14 * e
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }

      // Month labels: across the top in 2D, along the front edge in 3D. They cross-fade.
      ctx.font = '500 10px "Geist Mono Variable", ui-monospace, monospace'
      const a2 = 1 - smooth(0, 0.35, e)
      const a3 = smooth(0.6, 1, e)
      ctx.textBaseline = 'alphabetic'
      for (const m of months) {
        if (a2 > 0.01) {
          ctx.fillStyle = `rgba(${pal.muted.join(',')},${a2})`
          ctx.fillText(m.label.toUpperCase(), px(m.week + off, -0.4), py(m.week + off, -0.4, 0))
        }
        if (a3 > 0.01) {
          ctx.fillStyle = `rgba(${pal.muted.join(',')},${a3})`
          ctx.fillText(m.label.toUpperCase(), px(m.week + 0.4, 7.9), py(m.week + 0.4, 7.9, 0))
        }
      }

      // Tooltip follows the hovered cell through the morph.
      if (hovered >= 0) {
        const o = hovered * 24
        const tx = (polys[o] + polys[o + 4]) / 2
        const ty = Math.min(polys[o + 1], polys[o + 3], polys[o + 7])
        tipEl.style.transform = `translate(${Math.round(tx)}px, ${Math.round(ty - 10)}px) translate(-50%, -100%)`
      }
    }

    const loop = () => {
      for (let i = 0; i < n; i++) {
        const goal = i === hovered ? 1 : 0
        hover[i] += (goal - hover[i]) * 0.2
      }
      draw()
      raf = visible ? requestAnimationFrame(loop) : 0
    }

    const hit = (x: number, y: number) => {
      for (let k = n - 1; k >= 0; k--) {
        const i = order[k]
        const o = i * 24
        if (inQuad(polys, o, x, y) || (faces[i] & 1 && inQuad(polys, o + 8, x, y)) || (faces[i] & 2 && inQuad(polys, o + 16, x, y))) return i
      }
      return -1
    }

    const onMove = (ev: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      const x = ev.clientX - r.left
      const y = ev.clientY - r.top
      yawGoal = (x / r.width - 0.5) * 0.35
      elevGoal = (y / r.height - 0.5) * -0.18
      const i = hit(x, y)
      if (i !== hovered) {
        hovered = i
        setActive(i >= 0 ? cells[i] : null)
      }
    }
    const onLeave = () => {
      hovered = -1
      yawGoal = elevGoal = 0
      setActive(null)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(loop)
    })
    io.observe(host)
    const mo = new MutationObserver(() => (pal = readPalette()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    cv.addEventListener('pointermove', onMove)
    cv.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      cv.removeEventListener('pointermove', onMove)
      cv.removeEventListener('pointerleave', onLeave)
    }
  }, [model, progressRef])

  const dfmt = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

  return (
    <div ref={stage} className={`relative ${className}`}>
      <canvas
        ref={canvas}
        role="img"
        aria-label={`${model.stats.total} GitHub contributions in the last year, ${model.stats.activeDays} active days. Shown as a heat map that rises into a 3D skyline.`}
        className="absolute inset-0 block"
      />
      <div
        ref={tip}
        aria-hidden
        className={`pointer-events-none absolute top-0 left-0 z-10 rounded-lg bg-text px-3 py-2 font-mono text-[11px] whitespace-nowrap text-bg shadow-xl transition-opacity duration-150 ${active ? 'opacity-100' : 'opacity-0'}`}
      >
        {active && (
          <>
            <strong className="font-semibold">{active.count ? `${active.count} contribution${active.count === 1 ? '' : 's'}` : 'No contributions'}</strong>
            <span className="opacity-70"> · {dfmt.format(Date.parse(active.date))}</span>
          </>
        )}
      </div>
    </div>
  )
}

function quad(ctx: CanvasRenderingContext2D, p: Float32Array, o: number, r: number) {
  if (r < 0.3) {
    ctx.moveTo(p[o], p[o + 1])
    ctx.lineTo(p[o + 2], p[o + 3])
    ctx.lineTo(p[o + 4], p[o + 5])
    ctx.lineTo(p[o + 6], p[o + 7])
    ctx.closePath()
    return
  }
  ctx.moveTo((p[o + 6] + p[o]) / 2, (p[o + 7] + p[o + 1]) / 2)
  for (let k = 0; k < 4; k++) {
    const b = (k + 1) % 4
    ctx.arcTo(p[o + k * 2], p[o + k * 2 + 1], p[o + b * 2], p[o + b * 2 + 1], r)
  }
  ctx.closePath()
}

function inQuad(p: Float32Array, o: number, x: number, y: number) {
  let sign = 0
  for (let k = 0; k < 4; k++) {
    const ax = p[o + k * 2]
    const ay = p[o + k * 2 + 1]
    const bx = p[o + ((k + 1) % 4) * 2]
    const by = p[o + ((k + 1) % 4) * 2 + 1]
    const cross = (bx - ax) * (y - ay) - (by - ay) * (x - ax)
    if (Math.abs(cross) < 1e-9) continue
    const sgn = cross > 0 ? 1 : -1
    if (!sign) sign = sgn
    else if (sgn !== sign) return false
  }
  return sign !== 0
}

