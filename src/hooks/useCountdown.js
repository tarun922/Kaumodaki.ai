import { useEffect, useState } from 'react'
import { LAUNCH } from '../data/site.js'
const T = new Date(LAUNCH.iso).getTime()
// Ticks every second; done=true once the launch time has passed.
export default function useCountdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const s = Math.floor(Math.max(0, T - now) / 1000)
  return { done: T - now <= 0, d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
}
