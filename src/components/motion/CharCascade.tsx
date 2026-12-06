import { useRef, type ElementType } from 'react'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../../lib/motion'

type Props = { as?: ElementType; children: string; className?: string; delay?: number }

/** Card titles: letters cascade up into place, quick and tight. */
export function CharCascade({ as: Tag = 'h3', children, className, delay = 0.1 }: Props) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      SplitText.create(el, {
        type: 'words,chars',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, {
            opacity: 0,
            yPercent: 60,
            duration: 0.8,
            ease: 'expo.out',
            delay,
            stagger: 0.018,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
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
