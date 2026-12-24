// Runs after `vite build`. Makes client-side routes work on any static host
// (Render, GitHub Pages, Vercel) without host-specific rewrite rules:
//   - dist/work/<slug>/index.html for every case study, so deep links load directly
//   - dist/404.html as a catch-all fallback for anything else
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'

const dist = new URL('../dist/', import.meta.url)
const index = new URL('index.html', dist)
const projects = readFileSync(new URL('../src/content/projects.ts', import.meta.url), 'utf8')
const slugs = [...projects.matchAll(/^\s+slug: '([^']+)'/gm)].map((m) => m[1])

for (const slug of slugs) {
  const dir = new URL(`work/${slug}/`, dist)
  mkdirSync(dir, { recursive: true })
  copyFileSync(index, new URL('index.html', dir))
}
mkdirSync(new URL('projects/', dist), { recursive: true })
copyFileSync(index, new URL('projects/index.html', dist))
copyFileSync(index, new URL('404.html', dist))
console.log(`[spa-routes] ${slugs.length} case-study pages + 404.html`)
