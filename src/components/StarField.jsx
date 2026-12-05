import { useEffect, useRef } from 'react'
// Twinkling, slowly drifting stars behind the hero. Off for reduced-motion users.
export default function StarField() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current, g = c.getContext('2d')
    let w, h, raf
    const stars = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.3, p: Math.random() * 6.28, s: 0.4 + Math.random() * 1.2, gold: Math.random() < 0.2 }))
    const fit = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight }
    const draw = t => {
      g.clearRect(0, 0, w, h)
      for (const s of stars) {
        const a = 0.25 + 0.75 * Math.abs(Math.sin((t / 1000) * s.s + s.p))
        g.fillStyle = s.gold ? `rgba(244,183,63,${a})` : `rgba(190,170,255,${a})`
        g.beginPath(); g.arc(s.x * w, (s.y * h + t * 0.004 * s.r) % h, s.r, 0, 6.28); g.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    fit(); addEventListener('resize', fit); raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', fit) }
  }, [])
  return <canvas ref={ref} className="stars" aria-hidden />
}
