import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import { animateFavicon } from './lib/favicon'
import App from './App'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const Projects = lazy(() => import('./pages/Projects'))

animateFavicon()

// Recover from stale chunk hashes after a deploy.
window.addEventListener('vite:preloadError', () => window.location.reload())

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'work/:slug',
        element: (
          <Suspense fallback={<div className="min-h-[100svh]" />}>
            <CaseStudy />
          </Suspense>
        ),
      },
      {
        path: 'projects',
        element: (
          <Suspense fallback={<div className="min-h-[100svh]" />}>
            <Projects />
          </Suspense>
        ),
      },
      { path: '*', element: <NotFound /> },
    ],
  },
], {
  // '/' on Vercel, '/my_webpage' on GitHub Pages (see vite.config.ts)
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
