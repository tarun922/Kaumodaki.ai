import { Heart } from 'lucide-react'
import Logo from './Logo.jsx'
import { SITE, REPO_URL, RELEASES_URL, L } from '../data/site.js'

const COLS = [
  ['Product', [['How it works', '/#how'], ['Features', '/#features'], ['Tour', '/#tour'], ['Roadmap', '/#roadmap'], ['FAQ', '/#faq']]],
  ['Docs', [['Getting started', '/docs/getting-started/'], ['Modes', '/docs/modes/'], ['Safe copy', '/docs/safe-copy/'], ['Commands', '/docs/commands/'], ['Troubleshooting', '/docs/troubleshooting/']]],
  ['Project', [['GitHub', REPO_URL], ['Releases', RELEASES_URL], ['Issues', `${REPO_URL}/issues`], ['Discussions', `${REPO_URL}/discussions`], ['BSD 3-Clause license', `${REPO_URL}/blob/main/LICENSE`]]],
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="fcols">
        <div className="fbrand"><b><Logo size={24} />{SITE.domain}</b><p>An open-source AI agent that lives in your IDE. Your keys, your machine, review before anything touches your repo.</p></div>
        {COLS.map(([t, links]) => (
          <nav key={t}><h4>{t}</h4>{links.map(([l, h]) => <a key={l} href={h.startsWith('/') ? L(h) : h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{l}</a>)}</nav>
        ))}
      </div>
      <div className="wordmark" aria-hidden>{SITE.name}</div>
      <p className="made">This website is made with {SITE.name} too <Heart size={15} /></p>
      <p className="legal">BSD 3-Clause licensed · © 2026 tarun</p>
    </footer>
  )
}
