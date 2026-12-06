import { useState } from 'react'
import { Github, Star, Menu, X, Search } from 'lucide-react'
import { SITE, REPO_URL, L } from '../data/site.js'
import useStars from '../hooks/useStars.js'
import useScrollSpy from '../hooks/useScrollSpy.js'
import Logo from './Logo.jsx'

const LINKS = [['How it works', '/#how', 'how'], ['Features', '/#features', 'features'], ['Tour', '/#tour', 'tour'], ['Docs', '/docs/', 'docs'], ['FAQ', '/#faq', 'faq']]

export default function Navbar({ docs }) {
  const stars = useStars()
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(LINKS.map(l => l[2]), docs)
  const close = () => setOpen(false)
  return (
    <header className={`nav ${open ? 'open' : ''}`}>
      <a className="brand" href={L('/')} onClick={close}><Logo size={46} />{SITE.domain}</a>
      <nav className="nav-links" onClick={close}>
        {docs
          ? <><a href={L('/')}>Home</a><a href={L('/docs/')} className="on">Docs</a><a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer">Issues</a></>
          : LINKS.map(([l, h, id]) => <a key={l} href={L(h)} className={active === id ? 'on' : ''}>{l}</a>)}
      </nav>
      <button className="kbtn" onClick={() => dispatchEvent(new Event('kd:palette'))} aria-label="Search and jump"><Search size={15} /><span>Search</span><kbd>Ctrl K</kbd></button>
      <a className="btn btn-ghost gh" href={REPO_URL} target="_blank" rel="noreferrer">
        <Github size={16} /> GitHub {stars > 0 && <><Star size={14} />{stars}</>}
      </a>
      <button className="menu-btn" onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
    </header>
  )
}
