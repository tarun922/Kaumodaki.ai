import { Download } from 'lucide-react'
import { DOWNLOADS } from '../data/downloads.js'
import { RELEASES_URL } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function Downloads() {
  return (
    <section className="section" id="download">
      <Reveal><h2>Download for your system</h2><p className="sub">Free and open source. Grab the build for your OS from the latest release.</p></Reveal>
      <div className="grid g3">
        {DOWNLOADS.map(({ icon: Icon, os, files, note }, i) => (
          <Reveal key={os} delay={i * 130}>
            <article className="card dl">
              <Icon size={24} /><h3>{os}</h3><p>{files}</p><small>{note}</small>
              <a className="btn btn-gold" href={RELEASES_URL} target="_blank" rel="noreferrer"><Download size={16} /> Get {os} build</a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
