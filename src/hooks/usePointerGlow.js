import { useEffect } from 'react'
// Feeds --mx/--my to any .card so its CSS spotlight follows the cursor.
export default function usePointerGlow() {
  useEffect(() => {
    const move = e => {
      const c = e.target.closest?.('.card')
      if (!c) return
      const r = c.getBoundingClientRect()
      c.style.setProperty('--mx', `${e.clientX - r.left}px`)
      c.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', move)
    return () => document.removeEventListener('pointermove', move)
  }, [])
}
