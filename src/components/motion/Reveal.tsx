import { useRef, type ReactNode, type ElementType } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion'

type Props = {
  as?: ElementType
  children: ReactNode
  className?: string
  /** Animate direct children with [data-reveal] in sequence instead of the wrapper. */
  stagger?: number
  y?: number
  delay?: number
}

/** Fade-and-rise on scroll. With `stagger`, animates `[data-reveal]` descendants one after another. */
export function Reveal({ as: Tag = 'div', children, className, stagger, y = 40, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const targets = stagger ? el.querySelectorAll('[data-reveal]') : el
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1.1,
        delay,
        stagger: stagger ?? 0,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
