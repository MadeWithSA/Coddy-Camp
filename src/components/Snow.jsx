import { useEffect, useRef } from 'react'

// Qor yog'ishi: canvas, yengil (mobilda kamroq qor parchasi)
export default function Snow({ enabled }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let raf = 0
    let flakes = []

    const make = (top) => ({
      x: Math.random() * w,
      y: top ? -10 : Math.random() * h,
      r: Math.random() * 2.8 + 0.9,
      s: Math.random() * 0.9 + 0.4,
      d: Math.random() * Math.PI * 2,
      o: Math.random() * 0.5 + 0.45,
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(140, Math.max(45, w / 9)))
      flakes = Array.from({ length: n }, () => make(false))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const dark = document.documentElement.getAttribute('data-theme') === 'dark'
      for (const f of flakes) {
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = dark ? `rgba(255,255,255,${f.o})` : `rgba(110,165,255,${f.o})`
        ctx.fill()
        f.y += f.s * (1 + f.r * 0.3)
        f.d += 0.012
        f.x += Math.sin(f.d) * 0.55
        if (f.y > h + 10) Object.assign(f, make(true))
        if (f.x > w + 10) f.x = -10
        if (f.x < -10) f.x = w + 10
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [enabled])

  if (!enabled) return null
  return <canvas ref={ref} className="snow" aria-hidden="true" />
}
