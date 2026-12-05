import { SAFETY } from '../data/content.js'

export default function Safety() {
  return (
    <section className="section" id="safety">
      <h2>Your repo stays yours</h2>
      <p className="sub">Nothing surprising happens to your code or your computer.</p>
      <div className="grid g3">
        {SAFETY.map(({ icon: Icon, title, text }) => (
          <article className="card" key={title}><Icon size={22} /><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
    </section>
  )
}
