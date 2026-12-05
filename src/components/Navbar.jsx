import { Github, Star } from 'lucide-react'
import { SITE, REPO_URL } from '../data/site.js'
import useStars from '../hooks/useStars.js'

export default function Navbar() {
  const stars = useStars()
  return (
    <header className="nav">
      <a className="brand" href="#top">{SITE.domain}</a>
      <nav className="nav-links">
        <a href="#how">How it works</a><a href="#tour">Tour</a><a href="#modes">Modes</a>
        <a href="#download">Download</a><a href="#start">Get started</a>
      </nav>
      <a className="btn btn-ghost" href={REPO_URL} target="_blank" rel="noreferrer">
        <Github size={16} /> GitHub {stars !== null && <><Star size={14} />{stars}</>}
      </a>
    </header>
  )
}
