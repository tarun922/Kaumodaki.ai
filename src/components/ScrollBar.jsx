import { useEffect, useRef } from 'react'
// Thin gold line at the top that fills as you scroll.
export default function ScrollBar() {
  const ref = useRef(null)
  useEffect(() => {
    const f = () => {
      const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)
      ref.current.style.transform = `scaleX(${Math.min(1, p)})`
    }
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return <div className="scrollbar" ref={ref} aria-hidden />
}
