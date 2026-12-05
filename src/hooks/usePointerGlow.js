import { useEffect } from 'react'
// Feeds --mx/--my to .card spotlights and makes .btn buttons pull toward the cursor.
export default function usePointerGlow() {
  useEffect(() => {
    const move = e => {
      const c = e.target.closest?.('.card')
      if (c) {
        const r = c.getBoundingClientRect()
        c.style.setProperty('--mx', `${e.clientX - r.left}px`)
        c.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
      const b = e.target.closest?.('.btn')
      if (b) {
        const r = b.getBoundingClientRect()
        b.style.setProperty('--tx', `${(e.clientX - r.left - r.width / 2) * 0.18}px`)
        b.style.setProperty('--ty', `${(e.clientY - r.top - r.height / 2) * 0.25}px`)
      }
    }
    const out = e => { const b = e.target.closest?.('.btn'); if (b) { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px') } }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerout', out)
    return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerout', out) }
  }, [])
}
