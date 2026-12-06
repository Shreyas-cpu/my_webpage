import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[100svh] place-items-center px-5 text-center">
      <div>
        <p className="font-display text-[clamp(6rem,24vw,16rem)] leading-none font-medium tracking-tighter text-accent">404</p>
        <p className="mt-4 text-xl text-muted">This route isn't wired to anything.</p>
        <Link to="/" className="mt-10 inline-block rounded-full bg-accent px-6 py-3 font-mono text-sm uppercase tracking-[0.12em] text-on-accent">
          Back home
        </Link>
      </div>
    </main>
  )
}
