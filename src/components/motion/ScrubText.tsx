import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion'

type Props = { text: string; accents?: readonly string[]; className?: string }

/** Words brighten one by one as the paragraph is scrolled through. Accent words light up in the accent colour. */
export function ScrubText({ text, accents = [], className }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = text.split(' ')

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const els = ref.current?.querySelectorAll('[data-word]')
      if (!els?.length) return
      gsap.fromTo(
        els,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: { trigger: ref.current, start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
        },
      )
    },
    { scope: ref },
  )

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} data-word className={accents.includes(word) ? 'text-accent' : undefined}>
          {word}{' '}
        </span>
      ))}
    </p>
  )
}
