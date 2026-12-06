import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/motion'

/**
 * Desktop cursor: a dot that tracks exactly and a ring that trails.
 * The ring grows over [data-cursor="link"] and shows a label over [data-cursor-label].
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return
    const d = dot.current!
    const r = ring.current!
    const l = label.current!
    document.documentElement.classList.add('has-cursor')

    const dx = gsap.quickTo(d, 'x', { duration: 0.08, ease: 'power3' })
    const dy = gsap.quickTo(d, 'y', { duration: 0.08, ease: 'power3' })
    const rx = gsap.quickTo(r, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.45, ease: 'power3' })
    let mode = ''

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      gsap.set([d, r], { opacity: 1 })
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)

      const target = e.target as Element | null
      const labelled = target?.closest<HTMLElement>('[data-cursor-label]')
      const link = target?.closest('a, button, [data-cursor="link"]')
      const next = labelled ? 'label' : link ? 'link' : 'default'
      if (next === mode) return
      mode = next
      if (next === 'label') {
        l.textContent = labelled!.dataset.cursorLabel ?? ''
        gsap.to(r, { scale: 2.6, backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', duration: 0.4, ease: 'expo.out' })
        gsap.to(l, { opacity: 1, duration: 0.2 })
        gsap.to(d, { scale: 0, duration: 0.2 })
      } else {
        gsap.to(l, { opacity: 0, duration: 0.15 })
        gsap.to(d, { scale: next === 'link' ? 0 : 1, duration: 0.25 })
        gsap.to(r, {
          scale: next === 'link' ? 1.6 : 1,
          backgroundColor: next === 'link' ? 'rgb(var(--glow) / 0.12)' : 'rgb(var(--glow) / 0)',
          borderColor: next === 'link' ? 'var(--accent)' : 'var(--line)',
          duration: 0.4,
          ease: 'expo.out',
        })
      }
    }
    const leave = () => gsap.to([d, r], { opacity: 0, duration: 0.2 })

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden [@media(pointer:fine)]:block">
      <div ref={dot} className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 rounded-full bg-accent opacity-0" />
      <div
        ref={ring}
        className="absolute -top-5 -left-5 grid h-10 w-10 place-items-center rounded-full border border-line opacity-0"
      >
        <span ref={label} className="font-mono text-[5px] font-medium uppercase tracking-[0.12em] text-on-accent opacity-0" />
      </div>
    </div>
  )
}
