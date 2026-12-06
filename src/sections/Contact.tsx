import { useState } from 'react'
import { profile } from '../content/profile'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Reveal } from '../components/motion/Reveal'
import { SplitReveal } from '../components/motion/SplitReveal'
import { ContactForm } from '../components/ContactForm'
import { scrollToTarget } from '../lib/lenis'
import { VelocityMarquee } from '../components/motion/VelocityMarquee'
import { ContactLaptop } from '../components/laptop/ContactLaptop'

const phrase = "Let's build something real"

function useLaptopMode() {
  const [on] = useState(
    () =>
      window.matchMedia('(min-width: 1024px) and (min-height: 640px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  return on
}

function Intro({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.contact.email}`
    }
  }
  return (
    <>
      <p data-scr className={`max-w-md leading-snug ${compact ? 'text-[26px]' : 'mt-8 text-2xl'}`}>
        Hiring for AI, agents or integration work? Or building something hard? I'd like to hear about it.
      </p>
      <button
        data-scr
        type="button"
        onClick={copy}
        data-cursor-label={copied ? 'Copied' : 'Copy'}
        className={`group block max-w-full text-left font-display font-medium [overflow-wrap:anywhere] ${compact ? 'mt-8 text-[21px]' : 'mt-10 text-[clamp(1.05rem,2vw,1.75rem)]'}`}
      >
        <span className="hl-line" data-on={copied}>
          {profile.contact.email}
        </span>
        <span className="mt-2 block font-mono text-[11px] tracking-[0.14em] text-muted uppercase">{copied ? 'Copied to clipboard ✓' : 'Click to copy'}</span>
      </button>
      <ul data-scr className={`flex flex-wrap gap-3 ${compact ? 'mt-8' : 'mt-12'}`}>
        {[
          { label: 'GitHub', href: profile.contact.github },
          { label: 'LinkedIn', href: profile.contact.linkedin },
          { label: 'Résumé', href: profile.resumePath },
        ].map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] transition-colors hover:border-accent hover:text-accent"
            >
              {l.label} ↗
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

export function Contact() {
  const laptop = useLaptopMode()

  return (
    <section id="contact" className="relative pt-28 sm:pt-40">
      <div aria-hidden className="overflow-hidden border-y border-line py-6">
        <VelocityMarquee speed={70} skew>
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex shrink-0 items-center gap-8 pr-8 font-display text-[clamp(3.5rem,10vw,9rem)] leading-none font-medium tracking-[-0.04em] whitespace-nowrap">
              {phrase}
              <span className="inline-block h-[0.32em] w-[0.32em] rounded-full bg-accent" />
            </span>
          ))}
        </VelocityMarquee>
      </div>
      <h2 className="sr-only">{phrase}</h2>

      {laptop ? (
        <ContactLaptop
          caption={
            <>
              <Eyebrow index="08" className="justify-center">
                Contact
              </Eyebrow>
              <p className="mt-5 font-display text-[clamp(2rem,4vw,3.5rem)] leading-none font-medium tracking-[-0.03em]">
                Open it up<span className="text-accent">.</span>
              </p>
              <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Keep scrolling ↓</p>
            </>
          }
        >
          <div className="flex h-full flex-col text-text">
            <div data-scr className="flex items-center gap-2 border-b border-line px-5 py-3 font-mono text-[12px] text-muted">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span className="ml-4">shreyas@g16 — ~/contact</span>
              <span className="ml-auto">{profile.location} · IST</span>
            </div>
            <div className="grid flex-1 grid-cols-[1fr_1.1fr] items-center gap-14 px-14 py-8">
              <div>
                <p data-scr className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
                  $ ./say-hello
                </p>
                <p data-scr className="mt-4 font-display text-[54px] leading-[0.95] font-medium tracking-[-0.03em]">
                  Let's build something real<span className="text-accent">.</span>
                </p>
                <div className="mt-6">
                  <Intro compact />
                </div>
              </div>
              <div data-scr>
                <ContactForm />
              </div>
            </div>
          </div>
        </ContactLaptop>
      ) : (
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 sm:px-10 lg:grid-cols-2">
          <Reveal>
            <Eyebrow index="08">Contact</Eyebrow>
            <Intro />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      )}

      <footer className="relative overflow-hidden bg-accent text-on-accent selection:bg-on-accent selection:text-accent">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,var(--on-accent)_1px,transparent_1px),linear-gradient(to_bottom,var(--on-accent)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_75%)]" />
        <div className="relative mx-auto max-w-7xl px-5 pt-24 pb-10 sm:px-10 sm:pt-32">
          <figure>
            <blockquote className="font-mono text-[clamp(2.1rem,6vw,5.75rem)] leading-[0.95] font-extrabold tracking-[-0.06em]">
              <SplitReveal as="span" className="block opacity-55">
                Linux by choice,
              </SplitReveal>
              {/* the blinking block cursor is drawn after the last split line (see .caret-after in index.css) */}
              <SplitReveal as="span" delay={0.15} className="caret-after block">
                debugger by necessity.
              </SplitReveal>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase opacity-75">
              <span className="h-px w-8 bg-on-accent" aria-hidden />
              $ whoami · {profile.name}
            </figcaption>
          </figure>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-on-accent/25 pt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-on-accent/75">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>{profile.location} · Open to remote</span>
            <button type="button" onClick={() => scrollToTarget(0, 0)} className="font-semibold text-on-accent underline-offset-4 hover:underline">
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>
    </section>
  )
}
