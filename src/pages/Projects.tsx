import { useEffect, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router'
import { categories, gallery, type GalleryProject } from '../content/gallery'
import { profile } from '../content/profile'
import { ProjectProp } from '../components/props/ProjectProp'
import { RepoLink } from '../components/ui/RepoLink'
import { SplitReveal } from '../components/motion/SplitReveal'
import { prefersReducedMotion } from '../lib/motion'

const EASE = [0.19, 1, 0.22, 1] as const

/** Tilts the card toward the pointer and moves the spotlight with it. */
function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || prefersReducedMotion()) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
  el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg)`
}
const untilt = (e: PointerEvent<HTMLElement>) => (e.currentTarget.style.transform = '')

function Card({ p, i }: { p: GalleryProject; i: number }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 80, rotateX: -18, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
      transition={{ duration: 0.8, ease: EASE, delay: (i % 3) * 0.1, layout: { duration: 0.6, ease: EASE } }}
      style={{ transformPerspective: 1000 }}
    >
      <article
        onPointerMove={tilt}
        onPointerLeave={untilt}
        className="spotlight group relative isolate flex h-full flex-col rounded-3xl border border-line bg-surface p-4 transition-[border-color,transform] duration-300 ease-out hover:border-accent/60"
      >
        <ProjectProp kind={p.prop} title={p.title} />
        <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{p.category}</p>
          <h2 className="mt-2 font-display text-2xl font-medium tracking-tight">{p.title}</h2>
          <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{t}</li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
            <RepoLink project={p} />
            {p.caseSlug && (
              <Link to={`/work/${p.caseSlug}`} viewTransition className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                Case study →
              </Link>
            )}
          </div>
        </div>
      </article>
    </motion.li>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All')
  const shown = filter === 'All' ? gallery : gallery.filter((p) => p.category === filter)

  useEffect(() => {
    document.title = 'Projects — Shreyas Mudholkar'
  }, [])

  return (
    <main id="main" className="relative isolate px-5 pt-36 pb-28 sm:px-10 sm:pt-44">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[60vh] bg-[radial-gradient(50%_60%_at_80%_0%,rgb(var(--glow)/0.14),transparent_70%)]" />
      <div className="mx-auto max-w-7xl">
        <Link to="/#work" className="font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent">
          ← Back home
        </Link>
        <SplitReveal as="h1" trigger="load" delay={0.3} className="mt-10 max-w-5xl font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9] font-medium tracking-[-0.04em]">
          Everything I’ve been building.
        </SplitReveal>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          Each panel is an illustration of what the project does. Where the code is public, there’s a link to it.
        </p>

        <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`relative isolate rounded-full border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${filter === c ? 'text-on-accent' : 'text-muted hover:text-text'}`}
            >
              {filter === c && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => <Card key={p.id} p={p} i={i} />)}
          </AnimatePresence>
        </ul>

        <p className="mt-16 text-center">
          <a href={profile.contact.github} target="_blank" rel="noreferrer" className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            More on GitHub ↗
          </a>
        </p>
      </div>
    </main>
  )
}
