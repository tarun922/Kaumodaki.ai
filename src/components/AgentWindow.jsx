import { useEffect, useState } from 'react'
import { GitBranch, FileDiff, CheckCircle2 } from 'lucide-react'

const LINES = [
  ['You', 'add dark mode to the settings page'],
  ['Pathfinder', 'found 3 files: Settings.jsx, theme.js, app.css'],
  ['Agent', 'working in a safe copy on branch kaumodaki'],
  ['Agent', 'npm test — 42 passed'],
]
export default function AgentWindow() {
  const [run, setRun] = useState(0) // replay the session every 10s
  useEffect(() => { const t = setInterval(() => setRun(r => r + 1), 10000); return () => clearInterval(t) }, [])
  return (
    <div className="win" aria-label="Example Kaumodaki session">
      <div className="win-bar"><i /><i /><i /><span><GitBranch size={13} /> kaumodaki</span></div>
      <div className="win-body" key={run}>
        {LINES.map(([who, text], i) => (
          <p key={i} className="win-line" style={{ '--d': `${0.5 + i * 0.9}s` }}>
            <b>{who}</b> {text}
          </p>
        ))}
        <p className="win-line win-done" style={{ '--d': '4.3s' }}>
          <FileDiff size={15} /> 3 files changed — review &amp; apply <CheckCircle2 size={15} />
        </p>
      </div>
    </div>
  )
}
