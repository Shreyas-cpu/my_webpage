import { useRef, type ElementType, type ReactNode } from 'react'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../../lib/motion'

type Props = { as?: ElementType; children: ReactNode; className?: string; delay?: number } & Record<string, unknown>

/**
 * Supporting text: lines fade up out of a soft blur, one after another.
 * Plain-string children are split into lines; rich children (e.g. with a <Highlight>)
 * animate as one block so inline effects stay intact.
 */
export function TextFade({ as: Tag = 'p', children, className, delay = 0.15, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const st = { trigger: el, start: 'top 88%', once: true }
      const from = { opacity: 0, y: 18, filter: 'blur(8px)', duration: 1.1, ease: 'expo.out', delay, clearProps: 'filter' }
      if (typeof children !== 'string') {
        gsap.from(el, { ...from, scrollTrigger: st })
        return
      }
      SplitText.create(el, {
        type: 'lines',
        autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { ...from, stagger: 0.09, scrollTrigger: st }),
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
