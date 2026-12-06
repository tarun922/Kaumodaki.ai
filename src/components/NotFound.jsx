import { Compass } from 'lucide-react'
import { L } from '../data/site.js'

export default function NotFound() {
  return (
    <main className="section nf">
      <Compass size={40} />
      <h1>Page not found</h1>
      <p className="sub">That address does not exist. Try the home page or the docs.</p>
      <div className="cta"><a className="btn btn-gold" href={L('/')}>Home</a><a className="btn btn-ghost" href={L('/docs/')}>Docs</a></div>
    </main>
  )
}
