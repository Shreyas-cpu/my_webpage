import { useRef } from 'react'
import { leadership } from '../content/profile'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { Eyebrow } from '../components/ui/Eyebrow'
import { SplitReveal } from '../components/motion/SplitReveal'
import { SpotlightCard } from '../components/motion/SpotlightCard'
import { SectionWipe } from '../components/motion/SectionWipe'
import { CharCascade } from '../components/motion/CharCascade'

/** Desktop: pinned horizontal scroll through the roles. Mobile: a vertical stack. */
export function Leadership() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const track = root.current!.querySelector<HTMLElement>('[data-track]')!
        const distance = () => track.scrollWidth - window.innerWidth + 80
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: { trigger: '[data-pin]', start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <SectionWipe className="bg-ink">
    <section ref={root} id="leadership" className="overflow-hidden">
      <div data-pin className="flex min-h-[100svh] flex-col justify-center py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-10">
          <Eyebrow index="06">Leadership & community</Eyebrow>
          <SplitReveal className="mt-8 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.03em]">
            I like building teams as much as systems.
          </SplitReveal>
        </div>

        <div data-track className="mt-14 flex flex-col gap-4 px-5 sm:px-10 lg:w-max lg:flex-row lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
          {leadership.map((r, i) => (
            <SpotlightCard as="article" key={r.org} className="flex flex-col rounded-3xl border border-line bg-surface p-7 lg:h-[46vh] lg:w-[360px]">
              <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                <span className="text-accent">{String(i + 1).padStart(2, '0')}</span>
                {r.dates && <span>{r.dates}</span>}
              </div>
              {r.stat ? (
                <p className="mt-8 font-display text-6xl font-medium tracking-tight">
                  {r.stat}
                  <span className="ml-2 font-mono text-xs tracking-[0.12em] text-muted uppercase">{r.statLabel}</span>
                </p>
              ) : (
                <div className="mt-8 h-px w-12 bg-accent" />
              )}
              <CharCascade className="mt-auto pt-8 font-display text-2xl font-medium tracking-tight">{r.org}</CharCascade>
              <p className="mt-1 text-accent">{r.role}</p>
              <p className="mt-3 text-muted">{r.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
    </SectionWipe>
  )
}
