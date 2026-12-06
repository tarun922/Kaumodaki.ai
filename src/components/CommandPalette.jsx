import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, CornerDownLeft, Compass, BookOpen, Github } from 'lucide-react'
import { PAGES } from '../docs/index.js'
import { REPO_URL, L } from '../data/site.js'
import { navigate } from '../router.js'

const SECTIONS = [['How it works', '/#how'], ['Watch a run', '/#demo'], ['Features', '/#features'], ['Free models', '/#free'], ['Tour', '/#tour'], ['Roadmap', '/#roadmap'], ['Download', '/#download'], ['Quick start', '/#start'], ['FAQ', '/#faq']]
const ITEMS = [
  ...SECTIONS.map(([l, h]) => ({ l, h: L(h), k: 'Section', I: Compass })),
  ...PAGES.map(p => ({ l: p.title, h: L(`/docs/${p.id}/`), k: 'Docs', I: BookOpen, s: p.summary })),
  { l: 'GitHub repository', h: REPO_URL, k: 'Link', I: Github },
  { l: 'Report an issue', h: `${REPO_URL}/issues`, k: 'Link', I: Github },
]

// Ctrl/Cmd+K: jump to any section, doc page or link.
export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const input = useRef(null)
  const list = useMemo(() => { const s = q.trim().toLowerCase(); return ITEMS.filter(x => !s || `${x.l} ${x.s || ''}`.toLowerCase().includes(s)) }, [q])
  useEffect(() => {
    const key = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(o => !o) }
      else if (e.key === 'Escape') setOpen(false)
    }
    const show = () => setOpen(true)
    addEventListener('keydown', key); addEventListener('kd:palette', show)
    return () => { removeEventListener('keydown', key); removeEventListener('kd:palette', show) }
  }, [])
  useEffect(() => { if (open) { setQ(''); setI(0); setTimeout(() => input.current?.focus(), 30) } }, [open])
  useEffect(() => setI(0), [q])
  const go = x => { if (!x) return; setOpen(false); x.h.startsWith('http') ? window.open(x.h, '_blank', 'noopener') : navigate(x.h) }
  const onKey = e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI(n => Math.min(n + 1, list.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI(n => Math.max(n - 1, 0)) }
    else if (e.key === 'Enter') go(list[i])
  }
  if (!open) return null
  return (
    <div className="pal-back" onClick={() => setOpen(false)}>
      <div className="pal" onClick={e => e.stopPropagation()} role="dialog" aria-label="Search and jump">
        <label className="pal-in"><Search size={18} /><input ref={input} value={q} onChange={e => setQ(e.target.value)} onKeyDown={onKey} placeholder="Jump to a section or a doc" /><kbd>esc</kbd></label>
        <ul>
          {list.map((x, k) => (
            <li key={x.h + x.l} className={k === i ? 'on' : ''} onMouseEnter={() => setI(k)} onClick={() => go(x)}>
              <x.I size={16} /><span>{x.l}{x.s && <small>{x.s}</small>}</span><em>{x.k}</em>{k === i && <CornerDownLeft size={14} />}
            </li>
          ))}
          {!list.length && <li className="none">Nothing found</li>}
        </ul>
      </div>
    </div>
  )
}
