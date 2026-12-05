import { useEffect, useState } from 'react'
import useReveal from '../hooks/useReveal.js'
// "157" counts 0→157, "10+" keeps its suffix, "BSD-3" just shows.
export default function CountUp({ value }) {
  const [ref, seen] = useReveal(0.6)
  const target = parseInt(value, 10)
  const suffix = String(value).replace(/^\d+/, '')
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen || Number.isNaN(target)) return
    let raf, t0
    const tick = t => {
      t0 ??= t
      const p = Math.min((t - t0) / 1100, 1)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, target])
  return <span ref={ref}>{Number.isNaN(target) ? value : `${n}${suffix}`}</span>
}
