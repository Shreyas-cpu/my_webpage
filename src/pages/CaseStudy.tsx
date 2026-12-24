import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { caseStudies, getCaseStudy } from '../content/projects'
import { SplitReveal } from '../components/motion/SplitReveal'
import { Reveal } from '../components/motion/Reveal'
import { Diagram } from '../components/Diagram'
import { ProjectProp } from '../components/props/ProjectProp'
import { RepoLink } from '../components/ui/RepoLink'
import { getByCase } from '../content/gallery'
import { Eyebrow } from '../components/ui/Eyebrow'
import { ScrollTrigger } from '../lib/motion'
import NotFound from './NotFound'
import { CharCascade } from '../components/motion/CharCascade'
import { TextFade } from '../components/motion/TextFade'

export default function CaseStudy() {
  const { slug } = useParams()
  const study = getCaseStudy(slug)

  useEffect(() => {
    if (study) document.title = `${study.title} — Shreyas Mudholkar`
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [study])

  if (!study) return <NotFound />

  const idx = caseStudies.indexOf(study)
  const next = caseStudies[(idx + 1) % caseStudies.length]

  return (
    <main id="main" key={study.slug}>
      <header className="relative isolate overflow-hidden px-5 pt-36 pb-20 sm:px-10 sm:pt-44">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_85%_0%,rgb(var(--glow)/0.14),transparent_70%)]" />
        <div className="mx-auto max-w-7xl">
          <Link to="/#work" className="font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent">
            ← All work
          </Link>
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                <span className="text-accent">{study.index}</span> — {study.kicker}
              </p>
              <SplitReveal as="h1" trigger="load" delay={0.15} className="mt-6 font-display text-[clamp(3rem,5.5vw,5.5rem)] leading-[0.92] font-medium tracking-[-0.04em]">
                {study.title}
              </SplitReveal>
              <Reveal delay={0.4} y={20}>
                <TextFade className="mt-8 text-[clamp(1.25rem,1.8vw,1.5rem)] leading-snug" delay={0.6}>{study.oneLiner}</TextFade>
              </Reveal>
              <Reveal delay={0.45} className="mt-8">
                <RepoLink project={getByCase(study.slug)!} />
              </Reveal>
            </div>
            <Reveal delay={0.35} className="min-w-0">
              <ProjectProp kind={getByCase(study.slug)!.prop} title={study.title} />
            </Reveal>
          </div>

          <Reveal stagger={0.08} delay={0.5} className="mt-16 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
            {[
              { k: 'Context', v: study.context },
              { k: 'My role', v: study.role },
              { k: 'Stack', v: study.stack.join(' · ') },
            ].map((x) => (
              <div key={x.k} data-reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{x.k}</p>
                <p className="mt-2 text-muted">{x.v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </header>

      <section className="px-5 py-20 sm:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.6fr_1.4fr]">
          <Eyebrow index="A">The problem</Eyebrow>
          <Reveal>
            <p className="font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.15] font-medium tracking-tight">{study.problem}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink px-5 py-24 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <Eyebrow index="B">Architecture</Eyebrow>
          <div className="mt-12 rounded-[28px] border border-line bg-bg/60 p-6 sm:p-12">
            <Diagram nodes={study.flow} size="lg" />
          </div>
          <Reveal as="ol" stagger={0.08} className="mt-16 grid gap-4 md:grid-cols-2">
            {study.approach.map((a, i) => (
              <li key={a.name} data-reveal className="rounded-3xl border border-line bg-surface/60 p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span className="text-accent">0{i + 1}</span>
                </p>
                <CharCascade className="mt-4 font-display text-2xl font-medium tracking-tight">{a.name}</CharCascade>
                <p className="mt-2 leading-relaxed text-muted">{a.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <Eyebrow index="C">Results</Eyebrow>
          <Reveal stagger={0.08} className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {study.metrics.map((m) => (
              <div key={m.label} data-reveal className="bg-bg p-8">
                <p className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none font-medium tracking-tight text-accent">{m.value}</p>
                <p className="mt-3 text-muted">{m.label}</p>
              </div>
            ))}
          </Reveal>

          {study.links.length > 0 && (
            <div className="mt-12 flex flex-wrap gap-3">
              {study.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] transition-colors hover:border-accent hover:text-accent"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <Link
        to={`/work/${next.slug}`}
        viewTransition
        data-cursor-label="Next"
        className="group block border-t border-line px-5 py-24 transition-colors duration-500 hover:bg-surface sm:px-10 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Next case study</p>
          <p className="mt-6 flex items-center justify-between gap-6 font-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.9] font-medium tracking-[-0.04em]">
            {next.title}
            <span className="text-accent transition-transform duration-700 ease-out-expo group-hover:translate-x-4">→</span>
          </p>
        </div>
      </Link>
    </main>
  )
}
