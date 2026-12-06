import { useEffect, useRef, type ReactNode } from 'react'
import { createTimeline, onScroll, stagger, utils } from 'animejs'
import { SlashLid } from './SlashLid'
import { scrollToTarget } from '../../lib/lenis'

/** Design size of the screen content; it's scaled to fit whatever the screen measures. */
const DESIGN_W = 1100

/**
 * Pinned contact scene, scrubbed by scroll with anime.js:
 * closed laptop seen from above (slash LEDs running) → lid swings open → camera levels
 * → screen powers on → the contact form is on the screen.
 * The whole thing is a CSS 3D line sketch; the screen holds real, usable DOM.
 */
export function ContactLaptop({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)

  // Scale the fixed-size screen content to the actual screen.
  useEffect(() => {
    const scr = screen.current
    const c = content.current
    if (!scr || !c) return
    const fit = () => {
      const s = scr.clientWidth / DESIGN_W
      c.style.transform = `scale(${s})`
      c.style.height = `${scr.clientHeight / s}px`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(scr)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const root = track.current
    if (!root) return
    const $ = (s: string) => root.querySelector(s) as HTMLElement
    const rig = $('[data-rig]')
    const lid = $('[data-lid]')
    const lip = $('[data-lip]')
    const flash = $('[data-flash]')
    const cap = $('[data-caption]')
    const items = root.querySelectorAll('[data-scr]')

    utils.set(rig, { translateY: '24%', rotateX: -66, scale: 0.5 })
    utils.set(lid, { rotateX: -90 })
    utils.set(lip, { opacity: 0 })
    utils.set(flash, { opacity: 0 })
    utils.set(items, { opacity: 0, translateY: 24 })

    let progress = 0
    const tl = createTimeline({
      defaults: { ease: 'inOut(3)' },
      autoplay: onScroll({
        target: root,
        enter: { target: 'top', container: 'top' },
        leave: { target: 'bottom', container: 'bottom' },
        sync: 0.25,
        onUpdate: (self) => (progress = self.progress),
      }),
    })
      // 1. closed laptop drifts up and grows
      .add(rig, { translateY: '8%', scale: 0.7, duration: 240 }, 0)
      // 2. lid swings open while the camera comes down
      .add(cap, { opacity: 0, translateY: -30, duration: 160 }, 220)
      .add(lid, { rotateX: 0, duration: 420, ease: 'inOut(2)' }, 230)
      .add(rig, { rotateX: -14, translateY: '0%', scale: 0.88, duration: 420 }, 230)
      // 3. camera levels, base lip appears
      .add(rig, { rotateX: 0, scale: 1, duration: 170 }, 650)
      .add(lip, { opacity: 1, duration: 120 }, 700)
      // 4. power on: flash, then the screen content boots in
      .add(flash, { opacity: [0, 0.85, 0], duration: 160, ease: 'out(2)' }, 720)
      .add(items, { opacity: 1, translateY: 0, duration: 140, delay: stagger(18), ease: 'out(3)' }, 780)
      // 5. hold so the form can be used
      .add(rig, { scale: 1, duration: 80 }, 920)

    // Keyboard users tabbing into the form before the lid is open get taken to the open laptop.
    // Mouse/touch clicks never trigger this (if you can click the form, the screen is open).
    let pointerDown = false
    const onPointer = () => {
      pointerDown = true
      setTimeout(() => (pointerDown = false), 300)
    }
    const onFocus = () => {
      if (pointerDown || progress >= 0.8) return
      // Page-absolute position (offsetTop is relative to the section, which sent people to Work).
      const end = root.getBoundingClientRect().top + window.scrollY + root.offsetHeight - window.innerHeight
      scrollToTarget(end, 0)
    }
    const scr = screen.current
    scr?.addEventListener('focusin', onFocus)
    scr?.addEventListener('pointerdown', onPointer, true)
    return () => {
      scr?.removeEventListener('focusin', onFocus)
      scr?.removeEventListener('pointerdown', onPointer, true)
      tl.revert()
    }
  }, [])

  return (
    <div ref={track} id="contact-laptop" className="relative h-[340vh]">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden [perspective:2400px]">
        <div data-caption className="absolute inset-x-0 top-[9vh] z-10 text-center">
          {caption}
        </div>

        <div
          data-rig
          className="relative origin-[50%_100%] [transform-style:preserve-3d] [--lw:min(1080px,88vw,calc((100svh-110px)*1.5))] [--lt:calc(var(--lw)*0.012)] [--bt:calc(var(--lw)*0.022)]"
          style={{ width: 'var(--lw)', height: 'calc(var(--lw) * 0.63)' }}
        >
          {/* LID */}
          <div data-lid className="absolute inset-0 origin-bottom [transform-style:preserve-3d]">
            {/* screen side */}
            <div className="absolute inset-0 rounded-[1.4%/2.2%] border border-line bg-surface p-[1.6%] pb-[2.6%] [backface-visibility:hidden]">
              <div className="absolute top-[0.55%] left-1/2 h-[0.6%] w-[0.6%] min-h-1 min-w-1 -translate-x-1/2 rounded-full bg-line" aria-hidden />
              <div ref={screen} className="relative h-full w-full overflow-hidden rounded-[0.6%] border border-line/70 bg-[#030406]">
                <div data-flash aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgb(var(--glow)/0.7),transparent_70%)]" />
                <div ref={content} className="absolute top-0 left-0 origin-top-left" style={{ width: DESIGN_W }}>
                  {children}
                </div>
              </div>
            </div>
            {/* lid back, with the slash LEDs, set back by the lid thickness */}
            <div className="absolute inset-0 rounded-[1.4%/2.2%] border border-line [backface-visibility:hidden] [transform:translateZ(calc(var(--lt)*-1))_rotateX(180deg)]">
              <SlashLid />
            </div>
            {/* lid edges (top, left, right) so it reads as a solid panel */}
            <span aria-hidden className="absolute top-0 left-0 w-full origin-top border border-line bg-surface [transform:rotateX(-90deg)]" style={{ height: 'var(--lt)' }} />
            <span aria-hidden className="absolute top-0 left-0 h-full origin-left border border-line bg-surface [transform:rotateY(90deg)]" style={{ width: 'var(--lt)' }} />
            <span aria-hidden className="absolute top-0 right-0 h-full origin-right border border-line bg-surface [transform:rotateY(-90deg)]" style={{ width: 'var(--lt)' }} />
          </div>

          {/* DECK (lies flat, seen while the camera is above) */}
          <div
            aria-hidden
            className="absolute top-full left-0 w-full origin-top rounded-b-[2%] border border-line bg-ink [transform-style:preserve-3d] [transform:rotateX(90deg)_translateZ(-3px)]"
            style={{ height: 'calc(var(--lw) * 0.6)' }}
          >
            {/* keyboard: fixed row heights, keys fill the row, nothing can overflow */}
            <div className="mx-auto mt-[5%] flex w-[86%] flex-col gap-[calc(var(--lw)*0.006)] overflow-hidden">
              {Array.from({ length: 6 }).map((_, r) => (
                <div key={r} className="flex gap-[0.7%]" style={{ height: r === 0 ? 'calc(var(--lw)*0.025)' : 'calc(var(--lw)*0.045)' }}>
                  {Array.from({ length: r === 5 ? 9 : r === 0 ? 16 : 14 }).map((_, k) => (
                    <span
                      key={k}
                      className={`h-full min-w-0 rounded-[3px] border border-line/80 bg-surface/40 ${
                        r === 5 && k === 4 ? 'flex-[5]' : (r === 1 && k === 13) || (r === 2 && k === 0) || (r === 3 && (k === 0 || k === 13)) || (r === 4 && (k === 0 || k === 13)) ? 'flex-[1.7]' : 'flex-1'
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="mx-auto mt-[4%] aspect-[16/9] w-[30%] rounded-[4px] border border-line/80" />
            {/* base edges hang down from the deck: front, left, right */}
            <span className="absolute top-full left-0 w-full origin-top rounded-b-[6px] border border-line bg-surface [transform:rotateX(-90deg)]" style={{ height: 'var(--bt)' }} />
            <span className="absolute top-0 left-0 h-full origin-left border border-line bg-surface [transform:rotateY(90deg)]" style={{ width: 'var(--bt)' }} />
            <span className="absolute top-0 right-0 h-full origin-right border border-line bg-surface [transform:rotateY(-90deg)]" style={{ width: 'var(--bt)' }} />
          </div>

          {/* front lip of the base, for the straight-on view */}
          <div
            data-lip
            aria-hidden
            className="absolute top-full left-[-4%] h-[2.6%] w-[108%] rounded-b-[40%_100%] border border-t-0 border-line bg-surface"
          >
            <span className="absolute top-0 left-1/2 h-1/2 w-[12%] -translate-x-1/2 rounded-b-md border border-t-0 border-line bg-ink" />
          </div>
        </div>
      </div>
    </div>
  )
}
