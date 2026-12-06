import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Maximize2 } from 'lucide-react'
import useTilt from '../hooks/useTilt.js'
import Lightbox from './Lightbox.jsx'

export default function ShotFrame({ shot }) {
  const tilt = useTilt(5)
  const [open, setOpen] = useState(false)
  const src = `${import.meta.env.BASE_URL}${shot.src}`
  return (
    <>
      <div className="shot zoomable" {...tilt} onClick={() => setOpen(true)} role="button" tabIndex={0} aria-label="Enlarge screenshot" onKeyDown={e => e.key === 'Enter' && setOpen(true)}>
        <img src={src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" decoding="async" />
        <span className="shine" aria-hidden />
        <span className="zoom"><Maximize2 size={15} /></span>
      </div>
      {open && createPortal(<Lightbox src={src} alt={shot.alt} onClose={() => setOpen(false)} />, document.body)}
    </>
  )
}
