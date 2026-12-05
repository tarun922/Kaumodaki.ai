import { Heart } from 'lucide-react'
import { SITE, REPO_URL } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="made">This website is made with {SITE.name} too <Heart size={15} /></p>
      <p><a href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a> · MIT licensed · © 2026 {SITE.name} contributors</p>
    </footer>
  )
}
