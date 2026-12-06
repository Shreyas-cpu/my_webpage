import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { CustomEase } from 'gsap/CustomEase'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase, Draggable, InertiaPlugin, useGSAP)

// Brand curve: very fast start, long soft landing. Used for headline reveals.
CustomEase.create('signal', 'M0,0 C0.12,0.82 0.2,1 1,1')

gsap.defaults({ ease: 'expo.out', duration: 1 })

export const EASE = {
  out: 'expo.out',
  outQuart: 'power4.out',
  inOut: 'power3.inOut',
  signal: 'signal',
} as const

/** Spring presets for Motion (UI-level animation). */
export const SPRING = {
  snappy: { type: 'spring', stiffness: 420, damping: 32, mass: 0.6 },
  soft: { type: 'spring', stiffness: 180, damping: 24 },
} as const

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { gsap, ScrollTrigger, SplitText, Draggable, useGSAP }
