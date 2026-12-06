import { ArrowRight, BookOpen } from 'lucide-react'
import { PAGES } from '../docs/index.js'
import { L } from '../data/site.js'
import Reveal from './Reveal.jsx'

const SHOW = ['getting-started', 'modes', 'safe-copy', 'models', 'commands', 'studio']

export default function DocsTeaser() {
  return (
    <section className="section" id="docs">
      <Reveal>
        <h2>Learn it in minutes</h2>
        <p className="sub">Full docs, written for people who just want to use it. Search them, copy the commands, done.</p>
      </Reveal>
      <div className="grid g3">
        {SHOW.map((id, i) => {
          const p = PAGES.find(x => x.id === id)
          return (
            <Reveal key={id} delay={(i % 3) * 110}>
              <a className="card docard" href={L(`/docs/${id}/`)}>
                <span className="ico"><p.icon size={22} /></span><h3>{p.title}</h3><p>{p.summary}</p>
                <span className="go">Read <ArrowRight size={15} /></span>
              </a>
            </Reveal>
          )
        })}
      </div>
      <Reveal><a className="btn btn-ghost docsall" href={L('/docs/')}><BookOpen size={16} /> Browse all {PAGES.length} guides</a></Reveal>
    </section>
  )
}
