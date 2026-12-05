import { Rocket } from 'lucide-react'
import useCountdown from '../hooks/useCountdown.js'
import { LAUNCH } from '../data/site.js'

export default function Banner() {
  const { done } = useCountdown()
  if (done) return null
  return <div className="banner"><Rocket size={15} /> Kaumodaki is not out yet. Launching {LAUNCH.label}.</div>
}
