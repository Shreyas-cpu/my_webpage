import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../../lib/motion'

type Props = {
  text: string
  className?: string
  /** 'scroll': decode once when scrolled into view. 'hover': re-decode when the parent link/button is hovered. */
  on?: Array<'scroll' | 'hover'>
}

const CHARS = 'ABCDEFGHJKLMNPRSTUVXYZ0123456789'

/** Mono label that "decodes" from noise into its text (GSAP ScrambleTextPlugin). */
export function Scramble({ text, className, on = ['scroll'] }: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      // Hand-rolled decode: always exactly `text.length` characters, spaces stay spaces,
      // characters lock in left to right. (The plugin could overshoot the length mid-tween.)
      const state = { p: 0 }
      let busy = false
      const run = () => {
        if (busy) return
        busy = true
        state.p = 0
        gsap.to(state, {
          p: 1,
          duration: Math.min(1.1, 0.35 + text.length * 0.035),
          ease: 'power1.out',
          onUpdate: () => {
            const locked = Math.floor(state.p * text.length)
            let out = ''
            for (let i = 0; i < text.length; i++) {
              const c = text[i]
              out += i < locked || c === ' ' ? c : CHARS[(Math.random() * CHARS.length) | 0]
            }
            el.textContent = out
          },
          onComplete: () => {
            el.textContent = text
            busy = false
          },
        })
      }
      if (on.includes('scroll')) ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: run })
      if (on.includes('hover')) {
        const host = (el.closest('a,button') as HTMLElement | null) ?? el
        host.addEventListener('pointerenter', run)
        return () => host.removeEventListener('pointerenter', run)
      }
    },
    { scope: ref, dependencies: [text] },
  )

  return (
    // Width is locked to the final text (mono font → 1ch per char) so nothing shifts while it decodes.
    <span ref={ref} className={`inline-block whitespace-pre ${className ?? ''}`} style={{ minWidth: `${text.length}ch` }} aria-label={text}>
      {text}
    </span>
  )
}
