import { Fragment, useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import type { FlowNode } from '../content/projects'

const nodeStyle: Record<FlowNode['kind'], string> = {
  ai: 'border-accent/50 bg-surface/80 text-text',
  data: 'border-data/50 bg-surface/80 text-text',
  guard: 'border-accent bg-accent text-on-accent shadow-[0_0_32px_rgb(var(--glow)/0.35)]',
}
const dotStyle: Record<FlowNode['kind'], string> = { ai: 'bg-accent', data: 'bg-data', guard: 'bg-on-accent' }

type Props = { nodes: FlowNode[]; size?: 'sm' | 'lg'; className?: string }

/**
 * Architecture pipeline: nodes appear in sequence, connectors draw, then packets travel the path forever.
 * Horizontal on wide screens, vertical on narrow ones.
 */
export function Diagram({ nodes, size = 'sm', className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const lg = size === 'lg'

  useGSAP(
    () => {
      const root = ref.current
      if (!root || prefersReducedMotion()) return
      const nodeEls = root.querySelectorAll('[data-node]')
      const lines = root.querySelectorAll('[data-line]')
      const packets = root.querySelectorAll<HTMLElement>('[data-packet]')

      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 85%', once: true } })
      nodeEls.forEach((node, i) => {
        tl.from(node, { opacity: 0, scale: 0.85, y: 12, duration: 0.7, ease: 'expo.out' }, i * 0.28)
        if (lines[i]) tl.from(lines[i], { scaleX: 0, scaleY: 0, duration: 0.5, ease: 'power3.inOut' }, i * 0.28 + 0.2)
      })
      tl.add(() => {
        packets.forEach((p, i) => {
          const horizontal = p.parentElement!.offsetWidth > p.parentElement!.offsetHeight
          gsap.fromTo(
            p,
            horizontal ? { left: '0%', top: '50%', opacity: 0 } : { top: '0%', left: '50%', opacity: 0 },
            {
              ...(horizontal ? { left: '100%' } : { top: '100%' }),
              keyframes: { opacity: [0, 1, 1, 0] },
              duration: 1.1,
              ease: 'power2.inOut',
              repeat: -1,
              repeatDelay: nodes.length * 0.35 - 1.1 > 0 ? nodes.length * 0.35 - 1.1 + 0.6 : 0.6,
              delay: i * 0.35,
            },
          )
        })
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={`flex flex-col items-stretch sm:flex-row sm:items-center ${className}`} role="img" aria-label={nodes.map((n) => n.label).join(' to ')}>
      {nodes.map((node, i) => (
        <Fragment key={node.label}>
          <div
            data-node
            className={`relative rounded-xl border backdrop-blur ${nodeStyle[node.kind]} ${lg ? 'shrink-0 px-5 py-4 sm:min-w-40' : 'min-w-0 px-3 py-2.5 sm:flex-1'}`}
          >
            <p className={`pr-3 font-display font-medium leading-tight ${lg ? 'text-xl' : 'text-sm'}`}>{node.label}</p>
            {node.sub && (
              <p className={`mt-1.5 font-mono leading-snug uppercase tracking-[0.08em] ${node.kind === 'guard' ? 'text-on-accent/70' : 'text-muted'} ${lg ? 'text-[11px]' : 'text-[9px]'}`}>
                {node.sub}
              </p>
            )}
            <span className={`absolute top-2 right-2 h-1.5 w-1.5 rounded-full ${dotStyle[node.kind]}`} aria-hidden />
          </div>
          {i < nodes.length - 1 && (
            <div className={`relative mx-auto sm:mx-0 ${lg ? 'h-10 w-px sm:h-px sm:min-w-10 sm:flex-1' : 'h-5 w-px sm:h-px sm:w-3 sm:shrink-0 lg:w-5'}`} aria-hidden>
              <span data-line className="absolute inset-0 origin-top bg-line sm:origin-left" />
              <span data-packet className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent opacity-0 shadow-[0_0_12px_var(--accent)]" />
            </div>
          )}
        </Fragment>
      ))}
    </div>
  )
}
