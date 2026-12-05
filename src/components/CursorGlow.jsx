import { useEffect, useRef } from 'react'
// A soft light that trails the cursor. Skipped on touch screens and for reduced motion.
export default function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(pointer:coarse)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf
    const move = e => { tx = e.clientX; ty = e.clientY }
    const loop = () => { x += (tx - x) * 0.12; y += (ty - y) * 0.12; ref.current.style.transform = `translate(${x - 250}px,${y - 250}px)`; raf = requestAnimationFrame(loop) }
    addEventListener('pointermove', move); raf = requestAnimationFrame(loop)
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  return <div className="cursor-glow" ref={ref} aria-hidden />
}
