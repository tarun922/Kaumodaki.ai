import { Sparkles } from 'lucide-react'
import { AGENTS } from '../data/content.js'

export default function Agents() {
  return (
    <section className="section" id="agents">
      <h2>Small helpers around the main model</h2>
      <p className="sub">Each micro agent can run on its own model and key, so a tiny fast model does the scouting.</p>
      <ul className="list">
        {AGENTS.map(([name, text]) => (
          <li key={name}><Sparkles size={16} /><div><h3>{name}</h3><p>{text}</p></div></li>
        ))}
      </ul>
    </section>
  )
}
