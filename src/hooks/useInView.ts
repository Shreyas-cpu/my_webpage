import { useEffect, useRef, useState } from 'react'

/** Fires once when the element enters the viewport. */
export function useInView<T extends Element>(options: IntersectionObserverInit = { rootMargin: '0px 0px -15% 0px' }) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    }, options)
    observer.observe(el)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])

  return [ref, inView] as const
}
