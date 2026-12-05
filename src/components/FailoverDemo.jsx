import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import Reveal from './Reveal.jsx'

const ROWS = ['OpenRouter', 'Mistral', 'Gemini', 'Cerebras', 'Groq', 'Ollama (local)']

export default function FailoverDemo() {
  const [idx, setIdx] = useState(0)
  const [hit, setHit] = useState(false)
  useEffect(() => {
    const t = setInterval(() => {
      setHit(h => { if (!h) return true; setIdx(i => (i + 1) % ROWS.length); return false })
    }, 1500)
    return () => clearInterval(t)
  }, [])
  return (
    <section className="section" id="free">
      <div className="two">
        <Reveal>
          <h2>Free tier ran out? It switches.</h2>
          <p className="sub">Add as many keys as you like. Kaumodaki rotates between them and falls back to the next provider on its own, so a limit never stops your work.</p>
          <p className="note">Illustration of the idea, not live data.</p>
        </Reveal>
        <Reveal delay={150}>
          <ul className="fail card" aria-label="Provider fallback illustration">
            {ROWS.map((r, i) => (
              <li key={r} className={i === idx ? (hit ? 'hit' : 'on') : ''}>
                <span>{r}</span>
                <em>{i === idx ? (hit ? 'limit reached' : 'answering') : ''}{i === idx && hit && <RefreshCw size={14} />}</em>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
