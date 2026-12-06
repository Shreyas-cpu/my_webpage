import { skills, certifications } from '../content/profile'
import { Eyebrow } from '../components/ui/Eyebrow'
import { SplitReveal } from '../components/motion/SplitReveal'
import { Reveal } from '../components/motion/Reveal'
import { SpotlightCard } from '../components/motion/SpotlightCard'
import { StackPlayground } from '../components/motion/StackPlayground'

const core = [...new Set(skills.flatMap((g) => g.items))].slice(0, 22)

export function Skills() {
  return (
    <section id="skills" className="px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <Eyebrow index="07">Skills & certifications</Eyebrow>
        <SplitReveal className="mt-8 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.03em]">
          The toolkit.
        </SplitReveal>

        <div className="mt-16">
          <StackPlayground items={core} />
        </div>

        <Reveal stagger={0.06} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g, i) => (
            <SpotlightCard
              key={g.group}
              tilt={4}
              data-reveal
              className={`group rounded-3xl border border-line bg-surface/50 p-6 transition-colors duration-500 hover:border-accent/50 ${i === 0 ? 'sm:col-span-2 lg:row-span-2' : ''}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{g.group}</p>
              <ul className={`mt-5 flex flex-wrap gap-2 ${i === 0 ? 'lg:gap-2.5' : ''}`}>
                {g.items.map((s) => (
                  <li
                    key={s}
                    className={`rounded-full border border-line px-3 py-1.5 transition-colors duration-300 group-hover:border-line hover:!border-accent hover:text-accent ${i === 0 ? 'lg:px-4 lg:py-2 lg:text-lg' : 'text-sm'}`}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </Reveal>

        <Reveal stagger={0.06} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c) => (
            <div key={c.name} data-reveal className="flex items-center justify-between gap-4 rounded-2xl border border-line px-5 py-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{c.issuer}</p>
                <p className="mt-1 font-medium">{c.name}</p>
              </div>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/15 text-sm text-accent" aria-hidden>
                ✓
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
