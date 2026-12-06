import { useRef } from 'react'
import { gsap, Draggable, useGSAP, prefersReducedMotion } from '../../lib/motion'

/**
 * Skill chips that drop in with a bounce when scrolled into view and can be grabbed and
 * thrown around inside the box (GSAP Draggable + InertiaPlugin). "Tidy up" springs them home.
 */
export function StackPlayground({ items }: { items: string[] }) {
  const box = useRef<HTMLDivElement>(null)

  const { contextSafe } = useGSAP(
    () => {
      const el = box.current
      if (!el) return
      const chips = gsap.utils.toArray<HTMLElement>('[data-chip]', el)
      if (prefersReducedMotion()) return

      gsap.from(chips, {
        y: () => -el.offsetHeight - 80,
        rotation: () => gsap.utils.random(-40, 40),
        opacity: 0,
        duration: 1.3,
        ease: 'bounce.out',
        stagger: { each: 0.05, from: 'random' },
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
      })

      let z = 10
      const drags = Draggable.create(chips, {
        type: 'x,y',
        bounds: el,
        inertia: true,
        edgeResistance: 0.65,
        throwResistance: 900,
        zIndexBoost: false,
        onPress() {
          gsap.set(this.target, { zIndex: ++z })
          gsap.to(this.target, { scale: 1.12, rotation: gsap.utils.random(-8, 8), duration: 0.3, ease: 'power3.out' })
        },
        onRelease() {
          gsap.to(this.target, { scale: 1, duration: 0.5, ease: 'elastic.out(1,0.45)' })
        },
      })
      return () => drags.forEach((d) => d.kill())
    },
    { scope: box },
  )

  const tidy = contextSafe!(() => {
    const chips = gsap.utils.toArray<HTMLElement>('[data-chip]', box.current)
    gsap.to(chips, { x: 0, y: 0, rotation: 0, duration: 1.1, ease: 'elastic.out(1,0.55)', stagger: { each: 0.02, from: 'random' } })
  })

  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <span>
          <span className="text-accent">●</span> Grab a chip and throw it
        </span>
        <button type="button" onClick={tidy} data-cursor="link" className="rounded-full border border-line px-3 py-1.5 transition-colors hover:border-accent hover:text-accent">
          Tidy up ↺
        </button>
      </div>
      <div
        ref={box}
        className="grid-lines relative flex min-h-[340px] flex-wrap content-center items-center justify-center gap-3 overflow-hidden rounded-[28px] border border-line bg-ink/60 p-8 sm:min-h-[400px] sm:p-14"
      >
        {items.map((s, i) => (
          <span
            key={s}
            data-chip
            data-cursor-label="Throw"
            className={`relative cursor-grab touch-none rounded-full border px-4 py-2 font-medium whitespace-nowrap select-none active:cursor-grabbing ${
              i % 5 === 0 ? 'border-accent bg-accent text-on-accent' : 'border-line bg-surface text-text'
            } ${i % 3 === 0 ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'}`}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}
