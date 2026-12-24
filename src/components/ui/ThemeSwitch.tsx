import { useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { motion } from 'motion/react'
import { prefersReducedMotion } from '../../lib/motion'

type Theme = 'noir' | 'lime'

// Fixed swatches: each option has to show its own colour, whichever theme is active.
const themes: { id: Theme; color: string; bg: string }[] = [
  { id: 'noir', color: '#ff8a3d', bg: '#06080c' },
  { id: 'lime', color: '#c6ff3d', bg: '#050505' },
]

const current = (): Theme => (document.documentElement.dataset.theme === 'lime' ? 'lime' : 'noir')

function apply(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themes.find((t) => t.id === theme)!.bg)
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Private mode: the choice just isn't remembered.
  }
  const url = new URL(location.href)
  url.searchParams.set('theme', theme)
  history.replaceState(history.state, '', url)
}

/** Two-position switch. The new palette spreads out in a circle from the click. */
export function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>(current)
  const next: Theme = theme === 'noir' ? 'lime' : 'noir'

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const swap = () => {
      apply(next)
      flushSync(() => setTheme(next))
    }
    if (!document.startViewTransition || prefersReducedMotion()) return swap()

    const root = document.documentElement
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    root.style.setProperty('--tx', `${x}px`)
    root.style.setProperty('--ty', `${y}px`)
    root.style.setProperty('--tr', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`)
    root.classList.add('theme-switching')
    document.startViewTransition(swap).finished.finally(() => root.classList.remove('theme-switching'))
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === 'lime'}
      aria-label="Lime theme"
      title={`Switch to ${next}`}
      onClick={toggle}
      data-cursor="link"
      className="relative flex h-10 items-center rounded-full border border-line bg-surface p-1 transition-colors hover:border-accent"
    >
      <motion.span
        aria-hidden
        className="absolute top-1 left-1 h-[30px] w-[30px] rounded-full border border-accent bg-accent/15 shadow-[0_0_18px_rgb(var(--glow)/0.5)]"
        initial={false}
        animate={{ x: theme === 'lime' ? 30 : 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
      />
      {themes.map((t) => (
        <span key={t.id} aria-hidden className="relative grid h-[30px] w-[30px] place-items-center">
          <motion.span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: t.color }}
            initial={false}
            animate={{ scale: theme === t.id ? 1.15 : 0.7, opacity: theme === t.id ? 1 : 0.5 }}
          />
        </span>
      ))}
    </button>
  )
}
