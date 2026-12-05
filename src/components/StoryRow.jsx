import { Check } from 'lucide-react'
import Reveal from './Reveal.jsx'
import ShotFrame from './ShotFrame.jsx'
import useParallax from '../hooks/useParallax.js'

export default function StoryRow({ shot }) {
  const { icon: Icon, label, title, text, points, wide, flip } = shot
  const par = useParallax()
  return (
    <article className={`story ${wide ? 'wide' : ''} ${flip ? 'flip' : ''}`}>
      <Reveal className="story-text">
        <span className="badge"><Icon size={17} /> {label}</span>
        <h3>{title}</h3>
        <p>{text}</p>
        <ul>{points.map((p, i) => <li key={p} style={{ '--k': i }}><Check size={16} />{p}</li>)}</ul>
      </Reveal>
      <Reveal className="story-shot" delay={150}>
        <div ref={par} className="par"><ShotFrame shot={shot} /></div>
      </Reveal>
    </article>
  )
}
