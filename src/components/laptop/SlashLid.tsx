import { useEffect, useRef } from 'react'
import { createTimeline, stagger } from 'animejs'

/**
 * Back of the laptop lid, line-sketch style, with a diagonal "slash" strip of LED dashes
 * (inspired by the slash lighting on Shreyas's 16" daily driver). LEDs loop with anime.js.
 */
export function SlashLid({ leds = 11, className = '' }: { leds?: number; className?: string }) {
  const strip = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = strip.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const dots = el.querySelectorAll('[data-led]')
    const tl = createTimeline({ loop: true, defaults: { ease: 'inOut(2)' } })
      .add(dots, { opacity: [0.15, 1, 0.15], duration: 900, delay: stagger(70) })
      .add(dots, { opacity: [0.15, 1, 0.15], duration: 900, delay: stagger(90, { from: 'center' }) }, '+=150')
      .add(dots, { opacity: [0.15, 0.9], duration: 260, delay: stagger(40, { from: 'last' }) }, '+=150')
      .add(dots, { opacity: [0.9, 0.15], duration: 500, delay: stagger(40) }, '+=250')
    return () => {
      tl.revert()
    }
  }, [])

  return (
    <div className={`relative h-full w-full overflow-hidden rounded-[inherit] bg-ink ${className}`}>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(140deg,color-mix(in_srgb,var(--surface)_90%,transparent),transparent_60%)]" />
      {/* machined diagonal ridge */}
      <div aria-hidden className="absolute top-1/2 left-[-20%] h-px w-[140%] -rotate-[32deg] bg-line" />
      <div aria-hidden className="absolute top-[56%] left-[-20%] h-px w-[140%] -rotate-[32deg] bg-line/60" />
      <div
        ref={strip}
        aria-hidden
        className="absolute top-1/2 left-1/2 flex aspect-[20/1] w-[58%] -translate-x-1/2 -translate-y-1/2 -rotate-[32deg] gap-[2.4%]"
      >
        {Array.from({ length: leds }).map((_, i) => (
          <span key={i} data-led className="h-full flex-1 -skew-x-[35deg] rounded-[2px] bg-accent opacity-20 shadow-[0_0_10px_var(--accent)]" />
        ))}
      </div>
    </div>
  )
}
