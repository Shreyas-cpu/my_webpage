import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile } from '../content/profile'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'peer w-full border-b border-line bg-transparent pt-6 pb-3 text-lg text-text outline-none transition-colors placeholder-transparent focus:border-accent'
const label =
  'pointer-events-none absolute top-6 left-0 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0'

/** Contact form posting to FormSubmit, with a mailto fallback on failure. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (data._honey) return setStatus('sent')
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.contact.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          _subject: `Portfolio — message from ${data.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || 'The message could not be sent.')
      form.reset()
      setStatus('sent')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The message could not be sent.')
      setStatus('error')
    }
  }

  return (
    <div className="relative min-h-[420px]">
      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex h-full min-h-[420px] flex-col justify-center rounded-3xl border border-accent/40 bg-surface p-8"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-xl text-on-accent">✓</span>
            <p className="mt-6 font-display text-3xl font-medium">Message sent.</p>
            <p className="mt-2 text-muted">Thanks — I'll get back to you soon.</p>
            <button type="button" onClick={() => setStatus('idle')} className="mt-8 w-fit font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Send another →
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={false} exit={{ opacity: 0 }} className="space-y-8">
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="relative">
              <input id="name" name="name" required placeholder="Name" className={field} disabled={status === 'sending'} />
              <label htmlFor="name" className={label}>Your name</label>
            </div>
            <div className="relative">
              <input id="email" name="email" type="email" required placeholder="Email" className={field} disabled={status === 'sending'} />
              <label htmlFor="email" className={label}>Email</label>
            </div>
            <div className="relative">
              <textarea id="message" name="message" required rows={4} placeholder="Message" className={`${field} resize-none`} disabled={status === 'sending'} />
              <label htmlFor="message" className={label}>What are you building?</label>
            </div>

            {status === 'error' && (
              <p role="alert" className="rounded-2xl border border-line bg-surface p-4 text-sm text-muted">
                {error}{' '}
                <a className="text-accent underline underline-offset-4" href={`mailto:${profile.contact.email}`}>
                  Email me directly instead.
                </a>
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group flex h-14 w-full items-center justify-between rounded-full bg-accent px-7 font-mono text-sm uppercase tracking-[0.12em] text-on-accent transition-colors hover:bg-accent-hot disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
              <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">→</span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
