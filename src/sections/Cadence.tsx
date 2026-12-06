import { useMemo, useRef, useState } from 'react'
import { contributions, githubUser } from '../content/contributions'
import { profile } from '../content/profile'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { ContributionSkyline, buildModel } from '../components/gl/ContributionSkyline'
import { Eyebrow } from '../components/ui/Eyebrow'
import { CountUp } from '../components/motion/CountUp'

/**
 * GitHub activity chapter. The section pins while you scroll; scroll progress folds the
 * flat heat map up into a 3D skyline (and back down when you scroll up).
 */
export function Cadence() {
  const root = useRef<HTMLElement>(null)
  const progress = useRef(prefersReducedMotion() ? 1 : 0)
  // Phones get the last ~6 months so cells stay readable; stats always cover the full year.
  const [narrow] = useState(() => window.matchMedia('(max-width: 640px)').matches)
  const days = useMemo(() => (narrow ? contributions.slice(-182) : contributions), [narrow])
  const { stats } = useMemo(() => buildModel(contributions), [])
  const busiest = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(Date.parse(stats.busiest.date))

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.set('[data-cap="3d"]', { autoAlpha: 0, y: 16 })
      gsap.timeline({
        scrollTrigger: {
          trigger: '[data-pin]',
          start: 'top top',
          end: '+=160%',
          pin: true,
          scrub: 0.7,
          onUpdate: (self) => {
            // Hold flat for the first 12% and fully built for the last 15%.
            progress.current = Math.min(1, Math.max(0, (self.progress - 0.12) / 0.73))
          },
        },
      })
        .to('[data-cap="2d"]', { autoAlpha: 0, y: -16, duration: 0.15 }, 0.4)
        .to('[data-cap="3d"]', { autoAlpha: 1, y: 0, duration: 0.15 }, 0.5)
        .to('[data-stat]', { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.15 }, 0.62)
        .to({}, { duration: 0.2 })
      gsap.set('[data-stat]', { autoAlpha: 0, y: 20 })
    },
    { scope: root },
  )

  const statItems = [
    { label: 'Active days', value: stats.activeDays, suffix: '' },
    { label: `Busiest day · ${busiest}`, value: stats.busiest.count, suffix: '' },
    { label: 'Longest streak', value: stats.longest, suffix: stats.longest === 1 ? ' day' : ' days' },
  ]

  return (
    <section ref={root} id="github" aria-label="GitHub activity" className="relative">
      <div data-pin className="flex min-h-[100svh] flex-col justify-center px-5 py-16 sm:px-10">
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow index="↳">Shipping cadence</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[0.95] font-medium tracking-[-0.03em]">
                <CountUp value={stats.total} className="text-accent" /> contributions
                <br />
                in the last year.
              </h2>
            </div>
            <div className="relative h-16 w-full sm:w-80">
              <p data-cap="2d" className="absolute inset-0 text-muted">
                Every square is a day on GitHub. <span className="text-text">Keep scrolling</span> — the year builds itself.
              </p>
              <p data-cap="3d" className="absolute inset-0 text-muted">
                Every tower is a day of shipping. <span className="text-text">Hover a day</span> to see what it held.
              </p>
            </div>
          </div>

          <div className="relative mt-8 rounded-[28px] border border-line bg-surface/40 p-3 sm:p-6">
            <ContributionSkyline days={days} progressRef={progress} className="h-[34vh] min-h-[220px] w-full sm:h-[40vh]" />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <a href={`https://github.com/${githubUser}`} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                github.com/{githubUser} ↗
              </a>
              <span className="flex items-center gap-1.5">
                Less
                {[0.09, 0.28, 0.5, 0.76, 1].map((k, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-2.5 rounded-[3px]"
                    style={{ background: i === 0 ? 'color-mix(in srgb, var(--text) 9%, var(--bg))' : `color-mix(in srgb, var(--accent) ${k * 100}%, var(--surface))` }}
                  />
                ))}
                More
              </span>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-3 gap-4">
            {statItems.map((s) => (
              <div key={s.label} data-stat className="border-t border-line pt-4">
                <dd className="font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-none font-medium tracking-tight">
                  {s.value}
                  <span className="text-[0.5em] text-muted">{s.suffix}</span>
                </dd>
                <dt className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="sr-only">{profile.name}'s public GitHub activity.</p>
        </div>
      </div>
    </section>
  )
}
