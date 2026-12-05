import { PROVIDERS } from '../data/content.js'

export default function Providers() {
  const loop = [...PROVIDERS, ...PROVIDERS]
  return (
    <section className="marquee" aria-label="Supported model providers">
      <div className="track">{loop.map((p, i) => <span key={i}>{p}</span>)}</div>
    </section>
  )
}
