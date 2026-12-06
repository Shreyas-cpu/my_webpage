import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

type Props = {
  children: ReactNode
  variant?: 'marker' | 'line'
  delay?: number
  className?: string
  /** Force on/off (e.g. hero waits for the intro). Defaults to in-view. */
  active?: boolean
}

/** Accent marker sweep (or underline) that draws when the phrase scrolls into view. */
export function Highlight({ children, variant = 'marker', delay = 450, className = '', active }: Props) {
  const [ref, seen] = useInView<HTMLSpanElement>({ rootMargin: '0px 0px -20% 0px' })
  const inView = active ?? seen
  return (
    <span
      ref={ref}
      data-on={inView}
      className={`${variant === 'marker' ? 'hl' : 'hl-line'} ${className}`}
      style={{ transitionDelay: inView ? `${delay}ms` : undefined }}
    >
      {children}
    </span>
  )
}
