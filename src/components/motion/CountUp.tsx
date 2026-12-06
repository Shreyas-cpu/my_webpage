import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion'

type Props = { value: number; decimals?: number; suffix?: string; className?: string }

const format = (n: number, decimals: number) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** Counts from 0 to `value` when scrolled into view. Renders the final value for no-JS/reduced motion. */
export function CountUp({ value, decimals = 0, suffix = '', className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const state = { n: 0 }
      gsap.to(state, {
        n: value,
        duration: 2,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => {
          el.textContent = format(state.n, decimals) + suffix
        },
      })
      el.textContent = format(0, decimals) + suffix
    },
    { scope: ref },
  )

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {format(value, decimals)}
      {suffix}
    </span>
  )
}
