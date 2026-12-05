import { useEffect, useRef } from 'react'
// Floats the element slightly against the scroll direction (sets --py).
export default function useParallax(strength = 28) {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight
      el.style.setProperty('--py', `${Math.max(-1, Math.min(1, p)) * -strength}px`)
    }
    const onScroll = () => { raf ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [strength])
  return ref
}
