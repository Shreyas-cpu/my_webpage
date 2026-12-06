# Design & Animation Toolkit

Reference for the portfolio redesign: what each tool does, how to install it, and how it fits this project (Vite 8 + React 19 + TypeScript + Tailwind v4).

> Checked December 2026. Items marked **(unverified)** were not shown on the vendor's site when checked. Confirm them before relying on them.

---

## Quick summary

| Tool | Type | Cost | Role in this project |
|---|---|---|---|
| [GSAP](https://gsap.com/) | Animation engine | Free (all plugins) | **Core.** Scroll choreography, timelines, text reveals |
| [Motion](https://motion.dev/) | React animation library | Free (Motion+ paid extras) | **Core.** Component and UI animations |
| [React Bits](https://reactbits.dev/) | Copy-in animated components | Free | **Selective.** Text effects, backgrounds, cards |
| [21st.dev](https://21st.dev/) | shadcn-style component registry + MCP | Free tier / paid membership | **Selective.** Layout building blocks |
| [ThreeUI](https://threeui.com/) | Three.js / WebGL components and templates | Paid tiers (see site) | **Optional.** One WebGL hero background |
| [Taste Skill](https://www.tasteskill.dev/) | Design-quality skill for AI coding agents | Free, MIT | **QA.** Responsive layout self-checks |
| [MotionSites](https://motionsites.ai/) | Marketplace of website-building prompts | Paid unlimited tier | **Inspiration only** |
| [anime.js](https://animejs.com/) | Animation engine | Free, MIT | **Skip.** Does the same job as GSAP |

---

## 1. GSAP: GreenSock Animation Platform

**What it does:** A professional JavaScript animation engine for timelines, tweens, and scroll-driven animation. Since 3.13, every former "Club" plugin is free and ships in the main package, including `ScrollTrigger`, `SplitText`, `ScrollSmoother`, `MorphSVG`, `DrawSVG`, `Flip`, and `MotionPath`.

**Install:**
```bash
npm install gsap @gsap/react
```

**Usage (React):**
```tsx
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

useGSAP(() => {
  const split = SplitText.create('.headline', { type: 'lines' })
  gsap.from(split.lines, { yPercent: 100, opacity: 0, stagger: 0.08, ease: 'power3.out' })
}, { scope: containerRef })
```

**In this project:** `gsap` 3.15 is already installed (`useScrollReveal.ts`, `CustomCursor.tsx`, `ProjectCard.tsx`). Add `@gsap/react` and move the components to `useGSAP()` so cleanup happens automatically. Use it for pinned case studies, the hero intro sequence, and line-by-line text reveals. Pair it with **Lenis** (already installed) for smooth scrolling.

---

## 2. Motion (formerly Framer Motion)

**What it does:** Declarative animation for React: `motion.div`, gestures (hover, tap, drag), layout animations, `AnimatePresence` exit animations, and springs. It's the renamed successor to Framer Motion.

**Install:**
```bash
npm install motion
```

**Usage:**
```tsx
import { motion, AnimatePresence } from 'motion/react'

<motion.div
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
/>
```

**In this project:** `framer-motion` is currently used in `MobileNav.tsx`. Migrate by replacing the package with `motion` and changing imports from `framer-motion` to `motion/react`. Use it for UI-level motion such as menus, hover states, layout shifts, and modals, and leave scroll choreography to GSAP.

---

## 3. React Bits

**What it does:** A free collection of animated, interactive React components: text animations (SplitText, BlurText, DecryptedText), animations, UI components, and backgrounds (Aurora, Particles, Beams). It isn't an npm dependency. The source code is copied into your project and you own it.

**Install (shadcn CLI):**
```bash
npx shadcn@latest add @react-bits/SplitText-TS-TW
```
The suffix picks the variant: `JS` or `TS`, then `CSS` or `TW`. For this project, always use **`-TS-TW`** (TypeScript + Tailwind).

**Manual install:** on a component's page, open the **Code** tab, choose TS + Tailwind, copy the files, and install the dependencies it lists.

> The shadcn CLI needs a `components.json`. If the project doesn't have one yet, run `npx shadcn@latest init` first (it also sets up the `@/` path alias).

**In this project:** use a small, curated set and restyle each one to the site's tokens (ink `#0B0E14`, signal `#FF8A3D`, Space Grotesk/Inter/JetBrains Mono). Some components pull in their own dependencies (e.g. `ogl`, `three`, `gsap`), so check the bundle size before adopting one.

---

## 4. 21st.dev

**What it does:** A community registry of shadcn-style React + Tailwind components (navbars, heroes, pricing, timelines, bento grids, forms) and templates. It also offers an MCP server and CLI so coding agents can search and insert components, plus **21st AI**, a paid add-on for generating and refining UI.

**Install a component:**
- **shadcn CLI:** every component page shows its own `npx shadcn@latest add "https://21st.dev/r/<author>/<component>"` style command. Copy it from the page.
- **Copy prompt:** click "Copy prompt" and paste it into Claude Code. The agent then adapts the component to your stack.

**Agent / MCP setup:**
```bash
npx @21st-dev/cli@latest init --client claude
```
Other client values: `cursor`, `codex`, `vscode`, `devin` (`windsurf` is an alias for `devin`). Full setup docs: <https://21st.dev/mcp.md>

**Pricing:** free browsing with **2 component copies per day**. The paid membership adds unlimited copies and premium templates; 21st AI is billed with monthly credits. See <https://21st.dev/pricing.md>.

**In this project:** use it for structural pieces (case-study layouts, experience timeline, contact form) and adapt each one to the design system.

---

## 5. ThreeUI

**What it does:** A library of Three.js / WebGL components and full website templates: shader and WebGL backgrounds, ASCII fields, globes, hero sections, 3D assets, and complete "cinematic" landing pages. It's built on plain Three.js (sometimes with GSAP ScrollTrigger, Lenis, and UnrealBloom post-processing), **not** React Three Fiber. Many items are standalone HTML documents.

**Install (partly unverified):**
```bash
npm install @designcodeio/threeui   # package named on the site; exact command (unverified)
npm install three                    # likely peer dependency (unverified)
```
The docs say to install the package, import the shared stylesheet, check the peer requirements, and then render a component. See <https://threeui.com/installation>, plus <https://threeui.com/mcp> for agent integration and <https://threeui.com/pricing> for plans.

**In this project:** optional, for at most **one** WebGL hero background, as a lighter replacement for the Spline droid. It has to be wrapped in a React component with proper teardown (`renderer.dispose()`), a clamped DPR, and pausing when offscreen.

---

## 6. Taste Skill

**What it does:** A free, open-source (MIT) skill that improves the visual design quality of what AI coding agents build. It provides a page system, palettes, typography, and photo resources. It also runs **browser self-checks** at 1440, 768, and 390px, finds uneven spacing, clipped text, and empty gaps, and fixes them. It keeps your existing framework.

Works with Claude Code, Codex, Cursor, Grok Build, OpenCode, and Antigravity.

**Requirements:** Node 22+ and Chrome, Edge, or Chromium.

**Install (run in the project root; run it again to update):**
```bash
npx skills add Leonxlnx/taste-skill
```

**Usage:** open the project in Claude Code and describe what you want, for example "Redesign the projects section as case studies."

**In this project:** use it in the QA phase for responsive checks across the three breakpoints. Repo: `Leonxlnx/taste-skill` on GitHub.

---

## 7. MotionSites

**What it does:** A marketplace of ready-made AI prompts for building landing pages, hero sections, and individual sections. It's grouped by industry (portfolio, SaaS, AI products, agencies) and also lists sites, dashboards, backgrounds, and 3D websites. New prompts are added daily. It has an MCP page and a paid "Go Unlimited" tier.

**Install:** nothing to install. Browse <https://motionsites.ai/>, copy a prompt, and paste it into your AI tool. A **MotionSites connector** is also available inside Claude (claude.ai connectors). You need to log in once before using it.

**In this project:** use it for inspiration and reference, such as browsing the Portfolio and AI categories for layout and motion ideas. Don't paste templates in wholesale.

---

## 8. anime.js

**What it does:** A lightweight JavaScript animation engine (v4) for animating CSS, SVG, DOM attributes, and JS objects, with timelines, staggering, scroll-linked animation, and draggables.

**Install:**
```bash
npm install animejs
```

**Usage (v4):**
```ts
import { animate, stagger } from 'animejs'

animate('.node', { scale: [0, 1], delay: stagger(60), ease: 'outExpo' })
```

**In this project:** **don't add it.** It does the same job as GSAP, and two engines would mean a bigger bundle and inconsistent motion. Use it only if a specific effect is easier in anime.js.

---

## Recommended setup for the redesign

```bash
# Core animation stack
npm install gsap @gsap/react motion
npm uninstall framer-motion          # after migrating MobileNav imports to 'motion/react'

# shadcn CLI setup (needed for React Bits / 21st.dev installs)
npx shadcn@latest init

# Agent tooling
npx skills add Leonxlnx/taste-skill
npx @21st-dev/cli@latest init --client claude   # optional: 21st.dev MCP
```

**Motion rules for the whole site**
- **GSAP + Lenis** handle everything scroll-driven. **Motion** handles component and UI state.
- Use one set of easing and duration tokens (`--ease-out-quart`, `--dur-1` to `--dur-5` in `src/index.css`) for both libraries.
- Keep a single WebGL/3D moment per page. Pause rendering offscreen and clamp the DPR.
- Every animation needs a `prefers-reduced-motion` fallback.
