import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { getLenis } from '../lib/lenis'

const KEY = 'sm-booted'

/** First-visit intro: counter to 100, then the panel wipes up. Skipped on repeat visits and reduced motion. */
export function Boot({ onDone }: { onDone: () => void }) {
  const [show] = useState(() => !prefersReducedMotion() && sessionStorage.getItem(KEY) !== '1')
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!show) {
      onDone()
      return
    }
    getLenis()?.stop()
    const state = { n: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem(KEY, '1')
        getLenis()?.start()
        if (root.current) root.current.style.display = 'none'
      },
    })
    tl.to(state, {
      n: 100,
      duration: 1.4,
      ease: 'power3.inOut',
      onUpdate: () => {
        if (count.current) count.current.textContent = String(Math.round(state.n)).padStart(3, '0')
      },
    })
      .to(bar.current, { scaleX: 1, duration: 1.4, ease: 'power3.inOut' }, 0)
      .to('[data-boot-fade]', { opacity: 0, y: -20, duration: 0.4, stagger: 0.05 }, '+=0.1')
      .add(onDone, '-=0.1')
      .to(root.current, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '<')
    return () => {
      tl.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show])

  if (!show) return null

  return (
    <div ref={root} className="fixed inset-0 z-[90] flex flex-col justify-between bg-surface p-6 sm:p-10" aria-hidden>
      <p data-boot-fade className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
        Shreyas Mudholkar — Portfolio 2027
      </p>
      <div data-boot-fade>
        <span ref={count} className="block font-display text-[28vw] leading-[0.8] font-medium tracking-tighter tabular-nums sm:text-[18vw]">
          000
        </span>
        <div className="mt-6 h-px w-full bg-line">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
        </div>
        <p className="mt-3 flex justify-between font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <span>Connecting agents</span>
          <span>LLM → MCP → SAP</span>
        </p>
      </div>
    </div>
  )
}
