import { useRef } from 'react'
import { Link } from 'react-router'
import { caseStudies } from '../content/projects'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { Eyebrow } from '../components/ui/Eyebrow'
import { SplitReveal } from '../components/motion/SplitReveal'
import { Diagram } from '../components/Diagram'
import { CharCascade } from '../components/motion/CharCascade'
import { TextFade } from '../components/motion/TextFade'

/** Flagship case studies as stacked sticky cards; each card shrinks and dims as the next slides over it. */
export function Work() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const cards = gsap.utils.toArray<HTMLElement>('[data-card]')
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        // Card stays fully opaque (nothing shows through); it shrinks back and a dark
        // overlay dims it as the next card slides over.
        const st = { trigger: next, start: 'top bottom', end: 'top 12%', scrub: true }
        gsap.to(card.firstElementChild, { scale: 0.92, ease: 'none', scrollTrigger: st })
        gsap.to(card.querySelector('[data-shade]'), { opacity: 0.6, ease: 'none', scrollTrigger: st })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="work" className="relative px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <Eyebrow index="02">Selected work</Eyebrow>
        <SplitReveal className="mt-8 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.03em]">
          Three systems, built to run outside a demo.
        </SplitReveal>

        <div className="mt-20">
          {caseStudies.map((c, i) => (
            <div key={c.slug} data-card className="sticky mb-[12vh] last:mb-0" style={{ top: `calc(12vh + ${i * 18}px)`, zIndex: i + 1 }}>
              <Link
                to={`/work/${c.slug}`}
                viewTransition
                data-cursor-label="Read"
                className="group relative block origin-top overflow-hidden rounded-[28px] border border-line bg-surface transition-colors duration-500 hover:border-accent/60"
              >
                <span data-shade aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0" />
                <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:p-14">
                  <div className="flex flex-col">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      <span className="text-accent">{c.index}</span> — {c.kicker}
                    </p>
                    <CharCascade className="mt-6 font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.95] font-medium tracking-[-0.03em]">{c.title}</CharCascade>
                    <TextFade className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{c.oneLiner}</TextFade>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {c.tags.map((t) => (
                        <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto pt-10 font-display text-xl leading-snug text-text">
                      <span className="mr-2 inline-block h-2 w-2 -translate-y-0.5 rounded-full bg-accent" />
                      {c.outcome}
                    </p>
                    <span className="mt-8 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                      Read the case study
                      <span className="inline-block transition-transform duration-500 ease-out-expo group-hover:translate-x-2">→</span>
                    </span>
                  </div>

                  <div className="flex flex-col justify-between gap-8 rounded-2xl border border-line bg-bg/60 p-5 sm:p-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Architecture</p>
                    <Diagram nodes={c.flow} />
                    <dl className="grid grid-cols-2 gap-4 border-t border-line pt-6">
                      {c.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <dt className="sr-only">{m.label}</dt>
                          <dd className="font-display text-3xl font-medium tracking-tight">{m.value}</dd>
                          <dd className="mt-1 text-sm leading-snug text-muted">{m.label}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
