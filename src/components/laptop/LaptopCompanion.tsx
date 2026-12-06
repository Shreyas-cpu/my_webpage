import { useEffect, useRef } from 'react'
import { animate, onScroll } from 'animejs'
import { SlashLid } from './SlashLid'

/**
 * A tiny closed laptop that rides down the right edge as you read the page (anime.js
 * synced to scroll), then fades out as the big contact laptop takes over.
 */
export function LaptopCompanion() {
  const ref = useRef<HTMLDivElement>(null)
  const pct = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const dock = document.getElementById('contact-laptop')
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ride = animate(el, {
      translateY: ['0vh', '62vh'],
      rotate: [0, 8],
      ease: 'linear',
      autoplay: onScroll({
        target: document.documentElement,
        enter: { target: 'top', container: 'top' },
        leave: { target: 'bottom', container: 'bottom' },
        sync: true,
        onUpdate: (self) => {
          if (pct.current) pct.current.textContent = String(Math.round(self.progress * 100)).padStart(2, '0') + '%'
        },
      }),
    })
    const fade = dock
      ? animate(el.firstElementChild as HTMLElement, {
          opacity: [1, 0],
          scale: [1, 1.8],
          ease: 'in(2)',
          autoplay: onScroll({
            target: dock,
            enter: { target: 'top', container: 'bottom' },
            leave: { target: 'top', container: 'center' },
            sync: true,
          }),
        })
      : null
    return () => {
      ride.revert()
      fade?.revert()
    }
  }, [])

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed top-28 right-7 z-40 hidden min-[1400px]:block">
      <div className="flex flex-col items-center gap-2">
        <div className="h-9 w-14 rounded-[5px] border border-line shadow-[0_8px_24px_-8px_rgb(var(--glow)/0.35)]">
          <SlashLid leds={7} />
        </div>
        <div className="-mt-1.5 h-[3px] w-16 rounded-b-sm border border-t-0 border-line bg-surface" />
        <span ref={pct} className="font-mono text-[9px] tracking-[0.14em] text-muted">
          00%
        </span>
      </div>
    </div>
  )
}
