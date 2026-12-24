import { moreWork, otherProjects } from '../content/projects'
import { Reveal } from '../components/motion/Reveal'
import { VelocityMarquee } from '../components/motion/VelocityMarquee'
import { CharCascade } from '../components/motion/CharCascade'
import { ProjectProp } from '../components/props/ProjectProp'
import { RepoLink } from '../components/ui/RepoLink'
import { curtainTo } from '../components/motion/Curtain'
import { gallery, getProject } from '../content/gallery'

export function MoreWork() {
  return (
    <section aria-label="More projects" className="px-5 pb-28 sm:px-10 sm:pb-40">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">More work</p>
        <Reveal as="ul" stagger={0.07} className="mt-8 border-t border-line">
          {moreWork.map((p) => {
            const g = getProject(p.id)
            return (
              <li key={p.title} data-reveal className="group relative isolate grid gap-5 overflow-hidden border-b border-line py-8 md:grid-cols-[240px_1fr_1.2fr] md:items-center md:gap-10">
                <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-surface transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
                <ProjectProp kind={g.prop} title={p.title} className="max-w-sm transition-transform duration-500 ease-out-expo group-hover:scale-[1.04] md:ml-3" />
                <div>
                  <CharCascade as="p" className="font-display text-3xl font-medium tracking-tight sm:text-4xl">{p.title}</CharCascade>
                  {p.meta && <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{p.meta}</p>}
                </div>
                <div>
                  <p className="text-muted sm:text-lg">{p.text}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                  <RepoLink project={g} className="mt-5" />
                </div>
              </li>
            )
          })}
        </Reveal>

        <div className="mt-16 flex justify-center">
          <button
            type="button"
            data-cursor-label="Explore"
            onClick={() => curtainTo('/projects', 'All projects')}
            className="group relative isolate inline-flex items-center gap-4 overflow-hidden rounded-full border border-accent px-10 py-5 font-mono text-sm uppercase tracking-[0.16em] text-accent transition-colors duration-500 hover:text-on-accent"
          >
            <span aria-hidden className="absolute inset-0 -z-10 translate-y-full rounded-[50%] bg-accent transition-all duration-700 ease-out-expo group-hover:translate-y-0 group-hover:rounded-none" />
            Explore more · {gallery.length} projects
            <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
          </button>
        </div>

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
