import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../../lib/motion'

type Props = { children: ReactNode; speed?: number; className?: string; skew?: boolean }

/**
 * Infinite marquee whose speed follows scroll velocity: scroll faster and it races,
 * scroll up and it reverses. Optional skew leans the row into the motion.
 * Children are rendered twice; the track loops at -50%.
 */
export function VelocityMarquee({ children, speed = 40, className = '', skew = false }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const track = root.current?.querySelector<HTMLElement>('[data-track]')
      if (!track || prefersReducedMotion()) return
      let x = 0
      let dir = -1
      let boost = 0
      const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3' })
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity()
          dir = v < 0 ? 1 : -1
          boost = Math.min(Math.abs(v) / 120, 12)
          if (skew) skewTo(gsap.utils.clamp(-10, 10, -v / 300))
        },
      })
      const tick = (_t: number, dt: number) => {
        const half = track.scrollWidth / 2
        if (!half) return
        x += dir * (speed + boost * speed) * (dt / 1000)
        boost *= 0.92
        if (skew && boost < 0.05) skewTo(0)
        x = ((x % half) - half) % half
        gsap.set(track, { x })
      }
      gsap.ticker.add(tick)
      return () => {
        gsap.ticker.remove(tick)
        st.kill()
      }
    },
    { scope: root },
  )

  return (
    <div ref={root} className={`overflow-hidden ${className}`}>
      <div data-track className="flex w-max will-change-transform">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
