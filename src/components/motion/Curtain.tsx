import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useNavigate } from 'react-router'
import { prefersReducedMotion } from '../../lib/motion'

const EVENT = 'curtain:go'

/** Navigate to `to` behind a sweeping set of panels. */
export const curtainTo = (to: string, label: string) => window.dispatchEvent(new CustomEvent(EVENT, { detail: { to, label } }))

const COLS = 5

export function Curtain() {
  const navigate = useNavigate()
  const [job, setJob] = useState<{ to: string; label: string } | null>(null)

  useEffect(() => {
    const onGo = (e: Event) => {
      const next = (e as CustomEvent<{ to: string; label: string }>).detail
      if (prefersReducedMotion()) navigate(next.to)
      else setJob(next)
    }
    window.addEventListener(EVENT, onGo)
    return () => window.removeEventListener(EVENT, onGo)
  }, [navigate])

  // Once the panels cover the screen, swap the page, then lift them.
  useEffect(() => {
    if (!job) return
    const swap = window.setTimeout(() => navigate(job.to), 750)
    const lift = window.setTimeout(() => setJob(null), 1100)
    return () => {
      clearTimeout(swap)
      clearTimeout(lift)
    }
  }, [job, navigate])

  return (
    <AnimatePresence>
      {job && (
        <motion.div key="curtain" aria-hidden className="fixed inset-0 z-[150] flex" initial="in" animate="cover" exit="out">
          {Array.from({ length: COLS }, (_, i) => (
            <motion.span
              key={i}
              className="h-full flex-1 bg-accent"
              variants={{ in: { y: '101%' }, cover: { y: '0%' }, out: { y: '-101%' } }}
              transition={{ duration: 0.5, delay: i * 0.055, ease: [0.76, 0, 0.24, 1] }}
            />
          ))}
          <motion.p
            className="absolute inset-0 grid place-items-center px-6 text-center font-display text-[clamp(2.5rem,9vw,8rem)] font-medium tracking-[-0.04em] text-on-accent"
            variants={{ in: { opacity: 0, y: 40 }, cover: { opacity: 1, y: 0 }, out: { opacity: 0, y: -40 } }}
            transition={{ duration: 0.45, delay: 0.25 }}
          >
            {job.label}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
