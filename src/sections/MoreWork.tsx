import { moreWork, otherProjects } from '../content/projects'
import { Reveal } from '../components/motion/Reveal'
import { VelocityMarquee } from '../components/motion/VelocityMarquee'
import { CharCascade } from '../components/motion/CharCascade'

export function MoreWork() {
  return (
    <section aria-label="More projects" className="px-5 pb-28 sm:px-10 sm:pb-40">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">More work</p>
        <Reveal as="ul" stagger={0.07} className="mt-8 border-t border-line">
          {moreWork.map((p) => {
            const Row = p.href ? 'a' : 'div'
            return (
              <li key={p.title} data-reveal>
                <Row
                  {...(p.href ? { href: p.href, target: '_blank', rel: 'noreferrer', 'data-cursor-label': 'Repo' } : {})}
                  className="group relative isolate grid gap-3 overflow-hidden border-b border-line py-8 sm:grid-cols-[1fr_1.3fr_auto] sm:items-baseline sm:gap-10"
                >
                  <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-surface transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
                  <div className="transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                    <CharCascade as="p" className="font-display text-3xl font-medium tracking-tight sm:text-4xl">{p.title}</CharCascade>
                    {p.meta && <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{p.meta}</p>}
                  </div>
                  <p className="text-muted sm:text-lg">{p.text}</p>
                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                        {t}
                      </span>
                    ))}
                    {p.href && <span className="ml-2 text-accent transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>}
                  </div>
                </Row>
              </li>
            )
          })}
        </Reveal>

        <div className="relative mt-16 py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-label="Also built">
          <VelocityMarquee speed={30}>
            {otherProjects.map((p) => (
              <span key={p} className="mr-3 shrink-0 rounded-full border border-line bg-surface/50 px-4 py-2 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent">
                {p}
              </span>
            ))}
          </VelocityMarquee>
        </div>
      </div>
    </section>
  )
}
