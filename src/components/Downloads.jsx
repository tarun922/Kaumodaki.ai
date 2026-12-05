import { Download, Lock } from 'lucide-react'
import { DOWNLOADS } from '../data/downloads.js'
import { RELEASES_URL, LAUNCH } from '../data/site.js'
import useCountdown from '../hooks/useCountdown.js'
import Reveal from './Reveal.jsx'

export default function Downloads() {
  const { done } = useCountdown()
  return (
    <section className="section" id="download">
      <Reveal>
        <h2>Download for your system</h2>
        <p className="sub">{done ? 'Free and open source. Grab the build for your OS from the latest release.' : `Builds unlock on launch day, ${LAUNCH.label}.`}</p>
      </Reveal>
      <div className="grid g3">
        {DOWNLOADS.map(({ icon: Icon, os, files, note }, i) => (
          <Reveal key={os} delay={i * 130}>
            <article className="card dl">
              <Icon size={24} /><h3>{os}</h3><p>{files}</p><small>{note}</small>
              {done
                ? <a className="btn btn-gold" href={RELEASES_URL} target="_blank" rel="noreferrer"><Download size={16} /> Get {os} build</a>
                : <button className="btn btn-ghost" disabled><Lock size={15} /> Available 15 Dec</button>}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
