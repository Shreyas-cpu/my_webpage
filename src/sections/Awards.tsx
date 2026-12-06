import { awards } from '../content/profile'
import { Eyebrow } from '../components/ui/Eyebrow'
import { CountUp } from '../components/motion/CountUp'
import { Reveal } from '../components/motion/Reveal'
import { Highlight } from '../components/motion/Highlight'
import { Parallax } from '../components/motion/Parallax'
import { TextFade } from '../components/motion/TextFade'

export function Awards() {
  return (
    <section id="awards" className="px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <Eyebrow index="05">Hackathons & awards</Eyebrow>
        <div className="mt-10 flex flex-wrap items-end gap-x-10 gap-y-4 font-display font-medium tracking-[-0.04em]">
          <Parallax as="p" speed={14} className="text-[clamp(4.5rem,14vw,12rem)] leading-[0.8]">
            <CountUp value={25} suffix="+" />
            <span className="ml-3 align-top font-mono text-sm tracking-[0.14em] text-muted uppercase">hackathons</span>
          </Parallax>
          <Parallax as="p" speed={-14} className="text-[clamp(4.5rem,14vw,12rem)] leading-[0.8] text-accent">
            <CountUp value={5} suffix="+" />
            <span className="ml-3 align-top font-mono text-sm tracking-[0.14em] text-muted uppercase">wins & national finals</span>
          </Parallax>
        </div>
        <TextFade className="mt-8 max-w-2xl text-xl leading-snug text-muted">
          Including <Highlight>1st place at GDG TechSprint 2025</Highlight> in the Multimodal AI track.
        </TextFade>

        <Reveal as="ul" stagger={0.05} className="mt-16 border-t border-line">
          {awards.map((a) => (
            <li
              key={a.event}
              data-reveal
              className="group grid gap-1 border-b border-line py-5 transition-colors duration-300 hover:bg-surface/60 sm:grid-cols-[0.9fr_1.4fr_1fr] sm:items-baseline sm:gap-8 sm:px-3"
            >
              <span className={`flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] ${a.win ? 'text-accent' : 'text-muted'}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${a.win ? 'bg-accent' : 'bg-line'}`} />
                {a.result}
              </span>
              <span className="text-lg text-text">{a.event}</span>
              <span className="text-muted sm:text-right">{a.project}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
