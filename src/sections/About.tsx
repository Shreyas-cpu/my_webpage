import { education, manifesto, manifestoAccents, stats } from '../content/profile'
import { Eyebrow } from '../components/ui/Eyebrow'
import { ScrubText } from '../components/motion/ScrubText'
import { CountUp } from '../components/motion/CountUp'
import { Reveal } from '../components/motion/Reveal'
import { Parallax } from '../components/motion/Parallax'

export function About() {
  return (
    <section id="about" className="relative px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <Parallax speed={30}>
          <Eyebrow index="01">About</Eyebrow>
        </Parallax>
        <ScrubText
          text={manifesto}
          accents={manifestoAccents}
          className="mt-10 max-w-6xl font-display text-[clamp(1.75rem,4.2vw,3.75rem)] leading-[1.12] font-medium tracking-[-0.02em]"
        />

        <Reveal stagger={0.08} className="mt-24 grid grid-cols-2 border-t border-line sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} data-reveal className="border-b border-line py-8 pr-6 lg:border-b-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-6">
              <CountUp
                value={s.value}
                decimals={'decimals' in s ? s.decimals : 0}
                suffix={s.suffix}
                className="block font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-none font-medium tracking-tight"
              />
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{s.label}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-16 grid gap-6 rounded-3xl border border-line bg-surface/50 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">Education · Class of {education.graduating.split(' ')[1]}</p>
            <p className="mt-3 font-display text-2xl font-medium tracking-tight sm:text-3xl">{education.degree}</p>
            <p className="mt-1 text-muted">
              {education.school}, {education.city}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            {[`CGPA ${education.cgpa}`, ...education.extras, `Graduating ${education.graduating}`].map((x) => (
              <span key={x} className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                {x}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
