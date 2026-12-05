import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { REPO_URL } from '../data/site.js'
import useCountdown from '../hooks/useCountdown.js'

const CMD = `git clone ${REPO_URL}.git\nnpm install\nnpm run dev`

export default function GetStarted() {
  const [done, setDone] = useState(false)
  const launched = useCountdown().done
  const copy = () => {
    navigator.clipboard?.writeText(CMD).then(() => { setDone(true); setTimeout(() => setDone(false), 1800) })
  }
  return (
    <section className="section" id="start">
      <h2>Run it in a minute</h2>
      <p className="sub">Needs Node.js 20+ and Git. Windows, macOS and Linux. One free API key is enough.{!launched && ' Works from launch day, 15 December.'}</p>
      <div className="code">
        <button onClick={copy} aria-label="Copy commands">{done ? <Check size={16} /> : <Copy size={16} />}</button>
        <pre>{CMD}</pre>
      </div>
    </section>
  )
}
