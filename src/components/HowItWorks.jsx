import { STEPS } from '../data/steps.js'
import Reveal from './Reveal.jsx'

export default function HowItWorks() {
  return (
    <section className="section" id="how">
      <Reveal><h2>How it keeps your code safe</h2><p className="sub">The agent never edits your project directly.</p></Reveal>
      <Reveal className="how">
        <div className="line"><i /></div>
        {STEPS.map(({ icon: Icon, title, text }, k) => (
          <div className="step" key={title} style={{ '--k': k }}>
            <span className="dot"><Icon size={22} /></span>
            <h3>{title}</h3><p>{text}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
