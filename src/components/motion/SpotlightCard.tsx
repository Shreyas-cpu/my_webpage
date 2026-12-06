import { useRef, type ReactNode, type ElementType } from 'react'
import { gsap } from '../../lib/motion'

type Props = { children: ReactNode; className?: string; as?: ElementType; tilt?: number } & Record<string, unknown>

/**
 * Card with a pointer-following accent glow and a gentle 3D tilt (mouse only).
 * Glow position is fed through CSS vars, tilt through GSAP so it eases back on leave.
 */
export function SpotlightCard({ children, className = '', as: Tag = 'div', tilt = 6, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null)

  const move = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      gsap.to(el, { rotateY: (px - 0.5) * tilt, rotateX: (0.5 - py) * tilt, transformPerspective: 900, duration: 0.5, ease: 'power3.out' })
  }
  const leave = () => ref.current && gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'expo.out' })

  return (
    <Tag ref={ref} onPointerMove={move} onPointerLeave={leave} className={`spotlight relative isolate ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
