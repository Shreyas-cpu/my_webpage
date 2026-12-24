import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Nav } from './components/ui/Nav'
import { Cursor } from './components/ui/Cursor'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Curtain } from './components/motion/Curtain'
import { startLenis, getLenis } from './lib/lenis'

/** Root layout: smooth scroll, nav, cursor, grain. Pages render in <Outlet />. */
export default function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    startLenis()
  }, [])

  // New page without a hash: start at the top.
  useEffect(() => {
    if (hash) return
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <a href="#main" className="fixed top-3 left-3 z-[200] -translate-y-24 rounded-full bg-accent px-4 py-2 font-mono text-xs text-on-accent uppercase focus:translate-y-0">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <Outlet />
      <Curtain />
      <Cursor />
      <div className="grain" aria-hidden />
    </>
  )
}
