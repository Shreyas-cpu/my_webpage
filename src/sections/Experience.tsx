import { useRef } from 'react'
import { experience } from '../content/profile'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { Eyebrow } from '../components/ui/Eyebrow'
import { SplitReveal } from '../components/motion/SplitReveal'
import { Reveal } from '../components/motion/Reveal'
import { CharCascade } from '../components/motion/CharCascade'
import { TextFade } from '../components/motion/TextFade'

export function Experience() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        '[data-progress]',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-timeline]', start: 'top 70%', end: 'bottom 60%', scrub: true } },
      )
      gsap.utils.toArray<HTMLElement>('[data-dot]').forEach((dot) =>
        gsap.fromTo(
          dot,
          { scale: 0.4, backgroundColor: 'var(--line)' },
          { scale: 1, backgroundColor: 'var(--accent)', duration: 0.4, scrollTrigger: { trigger: dot, start: 'top 62%', toggleActions: 'play none none reverse' } },
        ),
      )
    },
    { scope: root },
  )

  return (
    <section ref={root} id="experience" className="px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow index="03">Experience</Eyebrow>
          <SplitReveal className="mt-8 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.03em]">
            Shipping where it counts.
          </SplitReveal>
          <TextFade className="mt-6 max-w-sm text-lg text-muted">Real clients, real deadlines, systems that stay running after I leave the room.</TextFade>
        </div>

        <div data-timeline className="relative pl-8 sm:pl-12">
          <div className="absolute top-2 bottom-2 left-[5px] w-px bg-line">
            <div data-progress className="h-full w-full origin-top bg-accent" />
          </div>
          {experience.map((job) => (
            <Reveal key={job.company} as="article" className="relative pb-16 last:pb-0">
              <span data-dot className="absolute top-2 -left-8 h-[11px] w-[11px] rounded-full bg-accent sm:-left-12" />
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                <span>{job.dates}</span>
                {job.current && <span className="rounded-full bg-accent px-2 py-0.5 text-on-accent">Now</span>}
              </div>
              <CharCascade className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">{job.company}</CharCascade>
              <p className="mt-1 text-accent">{job.role}</p>
              <TextFade className="mt-4 text-lg text-text">{job.summary}</TextFade>
              <ul className="mt-4 space-y-3 text-muted">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
