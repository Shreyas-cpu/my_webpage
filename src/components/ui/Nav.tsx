import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link, useLocation } from 'react-router'
import { navItems, profile } from '../../content/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToTarget, getLenis } from '../../lib/lenis'
import { ThemeSwitch } from './ThemeSwitch'
import { Scramble } from '../motion/Scramble'

const ids = navItems.map((n) => n.href.slice(1))

export function Nav() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const active = useActiveSection(onHome ? ids : [])
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 400 && y > last && !open)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  useEffect(() => {
    const lenis = getLenis()
    if (open) lenis?.stop()
    else lenis?.start()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e: React.MouseEvent, href: string) => {
    setOpen(false)
    if (!onHome) return // Router link navigates home; Home handles the hash.
    e.preventDefault()
    scrollToTarget(href)
    history.replaceState(null, '', href)
  }

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-3 py-2 pl-5 transition-colors duration-500 ${
            scrolled || open ? 'border-line bg-bg/75 backdrop-blur-xl' : 'border-transparent bg-transparent'
          }`}
        >
          <Link to="/" onClick={(e) => go(e, '#top')} className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight" data-cursor="link">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-accent font-mono text-[11px] font-bold text-on-accent">{profile.initials}</span>
            <span className="hidden sm:inline">{profile.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = onHome && active === item.href.slice(1)
              return (
                <li key={item.href}>
                  <Link
                    to={`/${item.href}`}
                    onClick={(e) => go(e, item.href)}
                    className={`relative isolate rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${isActive ? 'text-on-accent' : 'text-muted hover:text-text'}`}
                  >
                    {isActive && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    <Scramble text={item.label} on={['hover']} />
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeSwitch />
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors hover:border-accent hover:text-accent sm:inline-block"
            >
              Résumé ↗
            </a>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative grid h-10 w-10 place-items-center rounded-full bg-surface md:hidden"
            >
              <motion.span animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3 }} className="absolute h-px w-4 bg-text" />
              <motion.span animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3 }} className="absolute h-px w-4 bg-text" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-surface px-6 pb-12 md:hidden"
          >
            <ul className="space-y-2">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                >
                  <Link to={`/${item.href}`} onClick={(e) => go(e, item.href)} className="flex items-baseline gap-4 font-display text-5xl font-medium">
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <a href={profile.resumePath} target="_blank" rel="noreferrer" className="mt-10 font-mono text-sm uppercase tracking-[0.12em] text-accent">
              Download résumé ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
