import { Scramble } from '../motion/Scramble'

/** Small mono label used above section headings, e.g. "02 — Selected work". */
export function Eyebrow({ index, children, className = '' }: { index?: string; children: string; className?: string }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted ${className}`}>
      {index && <span className="text-accent">{index}</span>}
      <span className="h-px w-8 bg-line" aria-hidden />
      <Scramble text={children} />
    </p>
  )
}
