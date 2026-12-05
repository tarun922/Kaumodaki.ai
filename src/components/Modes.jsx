import { MODES } from '../data/content.js'

export default function Modes() {
  return (
    <section className="section" id="modes">
      <h2>Five modes, one shared memory</h2>
      <p className="sub">Pick how much freedom the agent gets. Switch any time — it remembers.</p>
      <div className="grid g5">
        {MODES.map(({ icon: Icon, name, text }) => (
          <article className="card" key={name}><Icon size={22} /><h3>{name}</h3><p>{text}</p></article>
        ))}
      </div>
    </section>
  )
}
