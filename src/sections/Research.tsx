import { research, conferences } from '../content/profile'
import { Eyebrow } from '../components/ui/Eyebrow'
import { SplitReveal } from '../components/motion/SplitReveal'
import { Reveal } from '../components/motion/Reveal'
import { Highlight } from '../components/motion/Highlight'
import { SpotlightCard } from '../components/motion/SpotlightCard'
import { SectionWipe } from '../components/motion/SectionWipe'
import { CharCascade } from '../components/motion/CharCascade'
import { TextFade } from '../components/motion/TextFade'

export function Research() {
  return (
    <SectionWipe className="bg-ink">
    <section id="research" className="px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <Eyebrow index="04">Research</Eyebrow>
        <SplitReveal className="mt-8 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.03em]">
          Building, then writing it down.
        </SplitReveal>

        <Reveal stagger={0.1} className="mt-16 grid gap-4 md:grid-cols-3">
          {research.map((r) => (
            <SpotlightCard
              as="article"
              key={r.title}
              data-reveal
              className={`flex flex-col rounded-3xl border p-7 ${r.highlight ? 'border-accent/50 bg-surface md:col-span-1' : 'border-line bg-surface/50'}`}
            >
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-muted">{r.venue}</span>
                {r.highlight ? (
                  <Highlight className="font-semibold">{r.status}</Highlight>
                ) : (
                  <span className="rounded-full border border-line px-2 py-0.5 text-muted">{r.status}</span>
                )}
              </div>
              <CharCascade className="mt-8 font-display text-4xl font-medium tracking-tight">{r.title}</CharCascade>
              <TextFade className="mt-3 leading-relaxed text-muted">{r.detail}</TextFade>
              {r.note && (
                <p className="mt-auto pt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent align-middle" />
                  {r.note}
                </p>
              )}
            </SpotlightCard>
          ))}
        </Reveal>

        <p className="mt-12 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          Conferences attended — <span className="text-text">{conferences.join(' · ')}</span>
        </p>
      </div>
    </section>
    </SectionWipe>
  )
}
