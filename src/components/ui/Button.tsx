import type { ReactNode, MouseEvent } from 'react'
import { Magnetic } from '../motion/Magnetic'

type Props = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void
  external?: boolean
  download?: boolean
  className?: string
}

/** Pill link-button. Text rolls up to a duplicate on hover; magnetic on desktop. */
export function Button({ href, children, variant = 'ghost', onClick, external, download, className = '' }: Props) {
  const base =
    'group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full px-6 font-mono text-[13px] uppercase tracking-[0.08em] transition-colors duration-300'
  const styles =
    variant === 'primary'
      ? 'bg-accent text-on-accent hover:bg-accent-hot'
      : 'border border-line bg-surface/60 text-text backdrop-blur hover:border-accent'
  return (
    <Magnetic strength={0.25}>
      <a
        href={href}
        onClick={onClick}
        data-cursor="link"
        className={`${base} ${styles} ${className}`}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        {...(download ? { download: '' } : {})}
      >
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{children}</span>
          <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
            {children}
          </span>
        </span>
      </a>
    </Magnetic>
  )
}
