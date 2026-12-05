import { useEffect } from 'react'
import { X } from 'lucide-react'

export default function Lightbox({ src, alt, onClose }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose()
    const prev = document.body.style.overflow
    addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = prev }
  }, [onClose])
  return (
    <div className="lb" onClick={onClose}>
      <button className="lb-x" aria-label="Close"><X size={22} /></button>
      <img src={src} alt={alt} onClick={e => e.stopPropagation()} />
    </div>
  )
}
