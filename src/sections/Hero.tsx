import { useEffect, useRef, useState } from 'react'
import { profile } from '../content/profile'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/motion'
import { scrollToTarget } from '../lib/lenis'
import { SignalField } from '../components/gl/SignalField'
import { ErrorBoundary } from '../components/ui/ErrorBoundary'
import { Highlight } from '../components/motion/Highlight'
import { Button } from '../components/ui/Button'

function LocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { timeZone: profile.timezone, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15_000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <span className="tabular-nums">{time} IST</span>
}

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const [lit, setLit] = useState(false)

  useGSAP(
    () => {
      const el = root.current
      if (!el || !ready) return
      gsap.set(el, { autoAlpha: 1 })
      if (prefersReducedMotion()) {
        setLit(true)
        return
      }
      const name = SplitText.create('[data-hero-name]', { type: 'chars,lines', mask: 'lines', charsClass: 'char' })
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from(name.chars, { yPercent: 120, duration: 1.4, stagger: 0.035 })
        .from('[data-hero-fade]', { y: 24, opacity: 0, duration: 1.1, stagger: 0.08 }, '-=1.0')
        .add(() => setLit(true), '-=0.6')

      // Interactive name: letters swell in weight (and warm up) as the cursor nears them.
      if (window.matchMedia('(pointer: fine)').matches) {
        const chars = name.chars as HTMLElement[]
        const setters = chars.map((c) => ({
          w: gsap.quickTo(c, 'fontWeight', { duration: 0.6, ease: 'power3' }),
          y: gsap.quickTo(c, 'y', { duration: 0.6, ease: 'power3' }),
        }))
        let frame = 0
        let px = -9999
        let py = -9999
        const update = () => {
          frame = 0
          chars.forEach((c, i) => {
            const r = c.getBoundingClientRect()
            const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2))
            const k = Math.max(0, 1 - d / 320)
            setters[i].w(700 + k * 200)
            setters[i].y(-k * 10)
            c.style.color = k > 0.55 ? 'var(--accent)' : ''
          })
        }
        const onMove = (e: PointerEvent) => {
          px = e.clientX
          py = e.clientY
          if (!frame) frame = requestAnimationFrame(update)
        }
        const onLeave = () => {
          px = py = -9999
          if (!frame) frame = requestAnimationFrame(update)
        }
        el.addEventListener('pointermove', onMove)
        el.addEventListener('pointerleave', onLeave)
        return () => {
          el.removeEventListener('pointermove', onMove)
          el.removeEventListener('pointerleave', onLeave)
          cancelAnimationFrame(frame)
        }
      }

      // Parallax out on scroll: name drifts up and fades as the next chapter arrives.
      gsap.to('[data-hero-inner]', {
        yPercent: -18,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section ref={root} id="top" className="invisible relative isolate flex min-h-[100svh] flex-col overflow-hidden px-5 pt-28 pb-8 sm:px-10">
      <ErrorBoundary fallback={null}>
        <SignalField className="absolute inset-0 -z-10" />
      </ErrorBoundary>
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(60%_50%_at_80%_40%,rgb(var(--glow)/0.10),transparent_70%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div data-hero-inner className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        <p data-hero-fade className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {profile.availability}
        </p>

        <h1 className="mt-8 font-mono font-bold tracking-[-0.06em] [&_.char]:transition-colors [&_.char]:duration-500">
          <span className="sr-only">{profile.name} — </span>
          <span data-hero-name aria-hidden className="block text-[clamp(3.2rem,13vw,12rem)] leading-[0.9]">
            {profile.firstName}
          </span>
          <span data-hero-name aria-hidden className="block text-[clamp(3.2rem,13vw,12rem)] leading-[0.9] text-muted/50">
            {profile.lastName}
          </span>
        </h1>

        <p data-hero-fade className="mt-8 max-w-3xl text-[clamp(1.25rem,2.4vw,2rem)] leading-snug tracking-tight text-text">
          {profile.headline.lead} <Highlight active={lit}>{profile.headline.highlight}</Highlight> {profile.headline.tail}
        </p>

        <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
          <Button
            href="#work"
            variant="primary"
            onClick={(e) => {
              e.preventDefault()
              scrollToTarget('#work')
            }}
          >
            See the work ↓
          </Button>
          <Button href={profile.resumePath} external>
            Résumé ↗
          </Button>
          <Button
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollToTarget('#contact')
            }}
          >
            Contact
          </Button>
        </div>
      </div>

      <div data-hero-fade className="mx-auto mt-12 flex w-full max-w-7xl items-end justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <span>
          {profile.location} · <LocalTime />
        </span>
        <span className="hidden items-center gap-3 sm:flex">
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-accent" />
          </span>
        </span>
      </div>
    </section>
  )
}
