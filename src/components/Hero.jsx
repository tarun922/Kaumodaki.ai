import { Star, Download } from 'lucide-react'
import AgentWindow from './AgentWindow.jsx'
import StarField from './StarField.jsx'
import CountUp from './CountUp.jsx'
import Countdown from './Countdown.jsx'
import useCountdown from '../hooks/useCountdown.js'
import { REPO_URL, RELEASES_URL, LAUNCH, L } from '../data/site.js'
import { STATS } from '../data/content.js'

const LINES = [['An', 'open-source', 'agent'], ['that', 'lives', 'in', 'your', 'IDE.']]
const Words = () => { let i = 0; return LINES.map((l, k) => <span key={k}>{l.map(w => <span className="w" key={w} style={{ '--i': i++ }}>{w}&nbsp;</span>)}{k === 0 && <br />}</span>) }

export default function Hero() {
  const { done } = useCountdown()
  return (
    <section className="hero" id="top">
      <StarField />
      <div className="glow" aria-hidden />
      <p className="pill"><i className="live-dot" />{done ? 'Live now' : `Launching ${LAUNCH.label}`}</p>
      <h1><Words /></h1>
      <p className="lead">
        Kaumodaki is an AI coding agent and editor in one. Bring your own keys, free tiers
        included, and review every change before it touches your repo.
      </p>
      <div className="cta">
        {done
          ? <a className="btn btn-gold" href={RELEASES_URL} target="_blank" rel="noreferrer"><Download size={17} /> Download</a>
          : <a className="btn btn-gold" href={REPO_URL} target="_blank" rel="noreferrer"><Star size={17} /> Star on GitHub</a>}
        <a className="btn btn-ghost" href={L('/#tour')}>Take the tour</a>
      </div>
      <Countdown />
      <AgentWindow />
      <dl className="stats">
        {STATS.map(([n, l]) => <div key={l}><dt><CountUp value={n} /></dt><dd>{l}</dd></div>)}
      </dl>
    </section>
  )
}
