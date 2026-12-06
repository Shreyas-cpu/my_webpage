import { useRef, type ReactNode, type ElementType } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion'

type Props = { children: ReactNode; speed?: number; className?: string; as?: ElementType }

/** Moves its content against the scroll. `speed` > 0 lags behind (drifts down), < 0 runs ahead. Percent of own height. */
export function Parallax({ children, speed = 20, className, as: Tag = 'div' }: Props) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      gsap.fromTo(
        ref.current,
        { yPercent: -speed },
        { yPercent: speed, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
