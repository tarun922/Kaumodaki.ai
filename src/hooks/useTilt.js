import { useRef } from 'react'
// 3D tilt that follows the pointer; resets on leave.
export default function useTilt(max = 8) {
  const ref = useRef(null)
  const onMove = e => {
    const el = ref.current, r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(1000px) rotateY(${x * max}deg) rotateX(${-y * max}deg) scale(1.02)`
  }
  const onLeave = () => { ref.current.style.transform = '' }
  return { ref, onPointerMove: onMove, onPointerLeave: onLeave }
}
