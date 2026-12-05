import { Rocket, Circle } from 'lucide-react'
import { ROADMAP } from '../data/faq.js'
import { LAUNCH } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function Roadmap() {
  return (
    <section className="section" id="roadmap">
      <Reveal><h2>What is next</h2><p className="sub">Launch first, then the roadmap follows the community.</p></Reveal>
      <ol className="road">
        <Reveal as="li" className="now"><Rocket size={18} /><div><h3>Launch</h3><p>{LAUNCH.label}</p></div></Reveal>
        {ROADMAP.map(([t], i) => (
          <Reveal as="li" key={t} delay={i * 90}><Circle size={18} /><div><h3>{t}</h3><p>Planned</p></div></Reveal>
        ))}
      </ol>
    </section>
  )
}
