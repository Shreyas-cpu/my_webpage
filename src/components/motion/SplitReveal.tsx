import { useRef, type ElementType } from 'react'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../../lib/motion'

type Props = {
  as?: ElementType
  children: string
  className?: string
  /** 'scroll' reveals when scrolled into view; 'load' plays immediately (after `delay`). */
  trigger?: 'scroll' | 'load'
  delay?: number
  stagger?: number
}

/**
 * Headline reveal: each word rises out of its line's mask, words staggered left to right.
 * 2D only (no rotateX inside the mask), so it never flickers or clips.
 */
export function SplitReveal({ as: Tag = 'h2', children, className, trigger = 'scroll', delay = 0, stagger = 0.045 }: Props) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      SplitText.create(el, {
        type: 'lines,words',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.words, {
            yPercent: 120,
            skewY: 6,
            duration: 1.1,
            stagger,
            delay,
            ease: 'expo.out',
            scrollTrigger: trigger === 'scroll' ? { trigger: el, start: 'top 85%', once: true } : undefined,
          }),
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
