import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { Boot } from '../components/Boot'
import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { SignalPath } from '../sections/SignalPath'
import { Work } from '../sections/Work'
import { MoreWork } from '../sections/MoreWork'
import { Experience } from '../sections/Experience'
import { Research } from '../sections/Research'
import { Cadence } from '../sections/Cadence'
import { Awards } from '../sections/Awards'
import { Leadership } from '../sections/Leadership'
import { Skills } from '../sections/Skills'
import { Contact } from '../sections/Contact'
import { LaptopCompanion } from '../components/laptop/LaptopCompanion'
import { ScrollTrigger } from '../lib/motion'
import { scrollToTarget } from '../lib/lenis'

export default function Home() {
  const [ready, setReady] = useState(false)
  const { hash } = useLocation()

  useEffect(() => {
    document.title = 'Shreyas Mudholkar — AI Engineer · Multi-agent systems · MCP'
  }, [])

  // Arriving with a hash (e.g. /#work from a case study): jump there once layout settles.
  useEffect(() => {
    if (!ready) return
    ScrollTrigger.refresh()
    if (hash) requestAnimationFrame(() => scrollToTarget(hash))
  }, [ready, hash])

  return (
    <>
      <Boot onDone={() => setReady(true)} />
      <main id="main">
        <Hero ready={ready} />
        <About />
        <SignalPath />
        <Work />
        <MoreWork />
        <Experience />
        <Cadence />
        <Research />
        <Awards />
        <Leadership />
        <Skills />
        <Contact />
      </main>
      {ready && <LaptopCompanion />}
    </>
  )
}
