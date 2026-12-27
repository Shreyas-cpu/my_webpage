// Chrome and Edge show only the first frame of a GIF favicon, so we step through
// the frames ourselves. Firefox animates /favicon.gif natively and is left alone.
// /favicon-frames.png is the GIF's frames at 64px, stacked vertically.
const SIZE = 64
const FRAME_MS = 60

export function animateFavicon() {
  if (navigator.userAgent.includes('Firefox')) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
  if (!link) return

  const sheet = new Image()
  sheet.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = SIZE
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const frames = Array.from({ length: sheet.height / SIZE }, (_, i) => {
      ctx.clearRect(0, 0, SIZE, SIZE)
      ctx.drawImage(sheet, 0, i * SIZE, SIZE, SIZE, 0, 0, SIZE, SIZE)
      return canvas.toDataURL('image/png')
    })

    const start = performance.now()
    link.type = 'image/png'
    // Frame is picked from the clock, so a throttled background tab stays in time.
    window.setInterval(() => {
      link.href = frames[Math.floor((performance.now() - start) / FRAME_MS) % frames.length]
    }, FRAME_MS)
  }
  sheet.src = `${import.meta.env.BASE_URL}favicon-frames.png`
}
