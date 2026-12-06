import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { Eyebrow } from '../components/ui/Eyebrow'
import { SplitReveal } from '../components/motion/SplitReveal'
import { Highlight } from '../components/motion/Highlight'
import { SectionWipe } from '../components/motion/SectionWipe'
import { TextFade } from '../components/motion/TextFade'

const steps = [
  { node: 'LLM', verb: 'Ask', kind: 'ai', text: 'Someone asks in plain language — approve a request, look up a vendor, check stock.' },
  { node: 'MCP server', verb: 'Gate', kind: 'guard', text: 'The model can only call tools that are authenticated and approved. No tool, no action.' },
  { node: 'SAP BTP', verb: 'Route', kind: 'data', text: 'Calls go through SAP BTP, which handles authentication and routing into the ERP.' },
  { node: 'OData', verb: 'Act', kind: 'data', text: 'OData APIs do exactly what the tool allows. Nothing hallucinated reaches live data.' },
] as const

const nodeTone = {
  ai: 'border-accent/60 bg-surface',
  guard: 'border-accent bg-accent text-on-accent',
  data: 'border-data/60 bg-surface',
} as const

/**
 * The thesis chapter. Desktop: pinned, scroll drives a packet through the pipeline and swaps the caption.
 * Mobile / reduced motion: a plain vertical list.
 */
export function SignalPath() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const nodes = gsap.utils.toArray<HTMLElement>('[data-step-node]')
        const captions = gsap.utils.toArray<HTMLElement>('[data-step-caption]')
        gsap.set(captions.slice(1), { autoAlpha: 0, y: 30 })
        gsap.set(nodes.slice(1), { opacity: 0.3 })

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: '[data-pin]', start: 'top top', end: '+=260%', pin: true, scrub: 0.8 },
        })
        tl.to('[data-track-fill]', { scaleX: 1, duration: steps.length - 1 }, 0)
        tl.to('[data-packet-main]', { left: '100%', duration: steps.length - 1 }, 0)
        steps.forEach((_, i) => {
          if (i === 0) return
          tl.to(nodes[i], { opacity: 1, scale: 1.06, duration: 0.25 }, i - 0.15)
          tl.to(nodes[i - 1], { scale: 1, duration: 0.25 }, i - 0.15)
          tl.to(captions[i - 1], { autoAlpha: 0, y: -30, duration: 0.3 }, i - 0.3)
          tl.to(captions[i], { autoAlpha: 1, y: 0, duration: 0.3 }, i - 0.1)
        })
        tl.to({}, { duration: 0.4 })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <SectionWipe className="bg-ink">
    <section ref={root} aria-labelledby="signal-title" className="relative">
      <div data-pin className="flex min-h-[100svh] flex-col justify-center px-5 py-24 sm:px-10">
        <div className="mx-auto w-full max-w-7xl">
          <Eyebrow index="↳">How I build</Eyebrow>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <SplitReveal as="h2" className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.03em]">
              Agents with a gate.
            </SplitReveal>
            <TextFade className="max-w-md text-lg leading-relaxed text-muted" id="signal-title">
              LLMs are powerful and unpredictable. So I put a <Highlight variant="line">governed layer</Highlight> between the model and anything real.
              Here's the path a request takes through the SAP·MCP gateway.
            </TextFade>
          </div>

          {/* Desktop: track + nodes */}
          <div className="relative mt-20 hidden lg:block">
            <div className="absolute top-1/2 right-[6%] left-[6%] h-px -translate-y-1/2 bg-line">
              <div data-track-fill className="h-full origin-left scale-x-0 bg-accent shadow-[0_0_16px_var(--accent)]" />
              <span data-packet-main className="absolute top-1/2 left-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_24px_6px_rgb(var(--glow)/0.6)]" />
            </div>
            <div className="relative flex justify-between">
              {steps.map((s, i) => (
                <div key={s.node} data-step-node className={`w-[19%] rounded-2xl border px-5 py-5 ${nodeTone[s.kind]}`}>
                  <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${s.kind === 'guard' ? 'text-on-accent/70' : 'text-muted'}`}>
                    0{i + 1} · {s.verb}
                  </p>
                  <p className="mt-2 font-display text-2xl font-medium">{s.node}</p>
                </div>
              ))}
            </div>
            <div className="relative mt-14 h-24">
              {steps.map((s, i) => (
                <p key={s.node} data-step-caption className="absolute inset-0 max-w-2xl font-display text-[clamp(1.5rem,2.4vw,2.25rem)] leading-tight tracking-tight">
                  <span className="text-accent">{s.verb}.</span> {s.text}
                  <span className="sr-only"> (step {i + 1})</span>
                </p>
              ))}
            </div>
          </div>

          {/* Mobile: vertical list */}
          <ol className="mt-14 space-y-4 lg:hidden">
            {steps.map((s, i) => (
              <li key={s.node} className={`rounded-2xl border p-5 ${nodeTone[s.kind]}`}>
                <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${s.kind === 'guard' ? 'text-on-accent/70' : 'text-muted'}`}>
                  0{i + 1} · {s.verb} · {s.node}
                </p>
                <p className="mt-2 text-lg leading-snug">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
    </SectionWipe>
  )
}
